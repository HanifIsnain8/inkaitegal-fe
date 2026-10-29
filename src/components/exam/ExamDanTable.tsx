import Table from "@/components/ui/Table";
import type { ExamDan } from "@/types/examDan";
import BeltBadge from "../ui/BeltBadge";
import { ExternalLink, Edit } from "lucide-react";

interface Props {
  examDans: ExamDan[];
  loading?: boolean;
  currentPage?: number;
  limit?: number;
  onEdit?: (item: ExamDan) => void;
}

export default function ExamDanTable({
  examDans,
  loading,
  currentPage = 1,
  limit = 10,
  onEdit,
}: Props) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
        Memuat riwayat Ujian Dan...
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      render: (_: ExamDan, index: number) =>
        (currentPage - 1) * limit + index + 1,
    },
    {
      header: "Tingkatan Dan",
      align: "left" as const,
      render: (item: ExamDan) => <BeltBadge belt={item.danLevel} />,
    },
    {
      header: "Tanggal Ujian",
      render: (item: ExamDan) =>
        item.examDate
          ? new Date(item.examDate).toLocaleDateString("id-ID", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })
          : "-",
    },
    {
      header: "Lokasi",
      align: "left" as const,
      render: (item: ExamDan) => item.location || "-",
    },
    {
      header: "Sertifikat",
      render: (item: ExamDan) =>
        item.certificateUrl ? (
          <a
            href={item.certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 hover:underline font-medium"
          >
            <ExternalLink size={14} />
          </a>
        ) : (
          <span className="text-xs text-gray-400 italic">Tidak ada</span>
        ),
    },
    {
      header: "Status",
      render: (item: ExamDan) => {
        const statusClass =
          item.status === "APPROVED"
            ? "bg-green-100 text-green-700"
            : item.status === "REJECTED"
              ? "bg-red-100 text-red-700"
              : "bg-yellow-100 text-yellow-700";

        const statusLabel =
          item.status === "APPROVED"
            ? "Disetujui"
            : item.status === "REJECTED"
              ? "Ditolak"
              : "Pending";

        return (
          <div className="flex flex-col items-center gap-1">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClass}`}
            >
              {statusLabel}
            </span>

            {item.status === "REJECTED" && item.rejectionReason && (
              <span
                className="text-[11px] text-red-600 max-w-[150px] truncate"
                title={item.rejectionReason}
              >
                Ket: {item.rejectionReason}
              </span>
            )}
          </div>
        );
      },
    },
    {
      header: "Aksi",
      render: (item: ExamDan) => (
        <button
          onClick={() => onEdit?.(item)}
          className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          title="Edit Data"
        >
          <Edit size={16} />
        </button>
      ),
    },
  ];

  return (
    <div>
      <Table
        data={examDans}
        columns={columns}
        keyExtractor={(item) => item.examDanId}
      />
    </div>
  );
}
