import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import Table from "@/components/ui/Table";
import type { Training } from "@/types/training";
import ConfirmDialog from "../ui/ConfirmDialog";
import { deleteTraining } from "@/services/trainingService";

interface Props {
  trainings: Training[];
  loading: boolean;
  currentPage?: number;
  limit?: number;
  onDeleted?: () => Promise<void>;
  onRefresh?: () => Promise<void>;
  readOnly?: boolean;
}

export default function TrainingTable({
  trainings,
  loading,
  currentPage = 1,
  limit = 10,
  onDeleted,
  onRefresh,
  readOnly,
}: Props) {
  const navigate = useNavigate();

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedTraining, setSelectedTraining] = useState<Training | null>(
    null,
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const handleOpenDelete = (training: Training) => {
    setSelectedTraining(training);
    setOpenDialog(true);
  };

  const handleDelete = async () => {
    if (!selectedTraining) return;

    try {
      setIsDeleting(true);

      await deleteTraining(selectedTraining.trainingId);
      if (onDeleted) {
        await onDeleted();
      } else if (onRefresh) {
        await onRefresh();
      }

      // Reset state setelah berhasil
      setOpenDialog(false);
      setSelectedTraining(null);
    } catch (error) {
      console.error("Gagal menghapus latihan:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
        Memuat latihan...
      </div>
    );
  }

  if (trainings.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center">
        <h3 className="font-semibold text-gray-700">Belum ada latihan</h3>
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      render: (_: Training, index: number) =>
        (currentPage - 1) * limit + index + 1,
    },
    {
      header: "Judul",
      align: "left" as const,
      render: (item: Training) => (
        <span className="font-semibold">{item.title}</span>
      ),
    },
    {
      header: "Pelatih",
      align: "left" as const,
      render: (item: Training) => {
        const names = item.coaches.map((coach) => coach.name);

        if (names.length <= 2) {
          return names.join(", ");
        }

        return `${names.slice(0, 2).join(", ")} +${names.length - 2}`;
      },
    },
    {
      header: "Hari",
      render: (item: Training) =>
        new Date(item.trainingStart).toLocaleDateString("id-ID", {
          weekday: "long",
        }),
    },
    {
      header: "Tanggal",
      render: (item: Training) =>
        new Date(item.trainingStart).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
    },
    {
      header: "Jam",
      render: (item: Training) =>
        `${new Date(item.trainingStart).toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        })} - ${new Date(item.trainingEnd).toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        })}`,
    },
    {
      header: "Action",
      render: (item: Training) => {
        const threeDaysAgo = new Date();
        threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
        const isPast = new Date(item.trainingEnd) < threeDaysAgo;

        return (
          <div className="flex gap-2 justify-center">
            <Button
              size="sm"
              onClick={() =>
                navigate(
                  readOnly
                    ? `/pusat/latihan/${item.trainingId}`
                    : `/dojo/latihan/${item.trainingId}`,
                )
              }
            >
              Absensi
            </Button>
            {!readOnly && !isPast && (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="edit"
                  onClick={() =>
                    navigate(`/dojo/latihan/edit/${item.trainingId}`)
                  }
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => handleOpenDelete(item)}
                >
                  Hapus
                </Button>
              </div>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <div>
      <Table
        data={trainings}
        columns={columns}
        keyExtractor={(item) => item.trainingId}
      />

      <ConfirmDialog
        open={openDialog}
        title="Hapus Latihan"
        description={`Apakah Anda yakin ingin menghapus latihan "${selectedTraining?.title}"?`}
        confirmText={isDeleting ? "Menghapus..." : "Hapus"}
        cancelText="Batal"
        danger
        onConfirm={handleDelete}
        onCancel={() => {
          setOpenDialog(false);
          setSelectedTraining(null);
        }}
      />
    </div>
  );
}
