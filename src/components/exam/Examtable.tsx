import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Table from "@/components/ui/Table";
import Badge from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import ConfirmDialog from "../ui/ConfirmDialog"; // Sesuaikan path ConfirmDialog jika perlu
import type { Exam } from "@/types/exam";
import { deleteExam } from "@/services/examService";

interface Props {
  exams: Exam[];
  loading: boolean;
  currentPage?: number;
  limit?: number;
  readonly?: boolean;
  basePath: string;
  onDeleted?: () => Promise<void>;
  onRefresh?: () => Promise<void>;
}

const getStatusLabel = (status: Exam["status"]) => {
  switch (status?.toUpperCase()) {
    case "DRAFT":
      return "Draft";

    case "OPEN":
      return "Dibuka";

    case "CLOSED":
      return "Ditutup";

    case "FINISHED":
      return "Selesai";

    default:
      return status;
  }
};

export default function ExamTable({
  exams,
  loading,
  currentPage = 1,
  limit = 10,
  readonly = false,
  basePath,
  onDeleted,
  onRefresh,
}: Props) {
  const navigate = useNavigate();

  // State untuk dialog konfirmasi hapus
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const SEMESTER_LABELS: Record<string, string> = {
    SEMESTER_ONE: "Semester 1",
    SEMESTER_TWO: "Semester 2",
  };

  // Buka dialog hapus
  const handleOpenDelete = (exam: Exam) => {
    setSelectedExam(exam);
    setOpenDialog(true);
  };

  // Eksekusi penghapusan
  const handleDelete = async () => {
    if (!selectedExam) return;

    try {
      setIsDeleting(true);

      await deleteExam(selectedExam.examId);
      if (onDeleted) {
        await onDeleted();
      } else if (onRefresh) {
        await onRefresh();
      }

      setOpenDialog(false);
      setSelectedExam(null);
    } catch (error) {
      console.error("Gagal menghapus draft ujian:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-gray-500">
        Memuat data ujian...
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      render: (_: Exam, index: number) => (
        <span className="text-sm font-medium text-gray-700">
          {(currentPage - 1) * limit + index + 1}
        </span>
      ),
    },
    {
      header: "Judul",
      align: "left" as const,
      render: (exam: Exam) => (
        <span className="font-semibold text-gray-900">{exam.title}</span>
      ),
    },
    {
      header: "Semester",
      render: (exam: Exam) => SEMESTER_LABELS[exam.semester] || exam.semester,
    },
    {
      header: "Tahun",
      render: (exam: Exam) => exam.year,
    },
    {
      header: "Tanggal Ujian",
      render: (exam: Exam) =>
        new Date(exam.examDate).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
    },
    {
      header: "Status",
      render: (exam: Exam) => {
        return (
          <Badge
            variant={
              exam.status === "OPEN"
                ? "success"
                : exam.status === "CLOSED"
                  ? "danger"
                  : "warning"
            }
          >
            {getStatusLabel(exam.status)}
          </Badge>
        );
      },
    },
    {
      header: "Action",
      render: (exam: Exam) => {
        const normalizedStatus = exam.status?.toUpperCase();
        const isDraft = exam.status?.toUpperCase() === "DRAFT";
        const isFinished = normalizedStatus === "FINISHED";

        return (
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate(`${basePath}/${exam.examId}`)}
            >
              Detail
            </Button>

            {!readonly && (
              <>
                {!isFinished && (
                  <Button
                    variant="edit"
                    size="sm"
                    onClick={() => navigate(`${basePath}/edit/${exam.examId}`)}
                  >
                    Edit
                  </Button>
                )}

                {isDraft && (
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleOpenDelete(exam)}
                  >
                    Hapus
                  </Button>
                )}
              </>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <div>
      <Table
        data={exams}
        columns={columns}
        keyExtractor={(exam) => exam.examId}
      />

      <ConfirmDialog
        open={openDialog}
        title="Hapus Draft Ujian"
        description={`Apakah Anda yakin ingin menghapus draft ujian "${selectedExam?.title}"?`}
        confirmText={isDeleting ? "Menghapus..." : "Hapus"}
        cancelText="Batal"
        danger
        onConfirm={handleDelete}
        onCancel={() => {
          setOpenDialog(false);
          setSelectedExam(null);
        }}
      />
    </div>
  );
}
