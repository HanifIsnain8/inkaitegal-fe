import { useState } from "react";
import Table from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import {
  getAchievementLabel,
  getCategoryLabel,
  getCompetitionStatusLabel,
  getLevelLabel,
} from "@/utils/competition";
import type { Competition } from "@/types/competition";
import { deleteCompetition } from "@/services/competitionService";
import { ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { getRoutePrefix } from "@/lib/route";
import { toast } from "sonner";

interface Props {
  competitions: Competition[];
  loading?: boolean;
  currentPage?: number;
  limit?: number;
  readOnly?: boolean;
  onDeleted?: () => void | Promise<void>;
  onVerify?: (competition: Competition) => void;
}

export default function CompetitionTable({
  competitions,
  loading = false,
  currentPage = 1,
  limit = 10,
  readOnly = false,
  onDeleted,
  onVerify,
}: Props) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const routePrefix = getRoutePrefix(user?.role);

  // State Modal Konfirmasi Hapus
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedCompetition, setSelectedCompetition] =
    useState<Competition | null>(null);

  const handleOpenDelete = (item: Competition) => {
    setSelectedCompetition(item);
    setOpenDialog(true);
  };

  const handleDelete = async () => {
    if (!selectedCompetition) return;

    try {
      await deleteCompetition(selectedCompetition.competitionId);
      toast.success("Data kompetisi berhasil dihapus");
      setOpenDialog(false);
      setSelectedCompetition(null);
      await onDeleted?.();
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Gagal menghapus data kompetisi",
      );
    }
  };

  const columns = [
    {
      header: "No",
      render: (_: Competition, index: number) =>
        (currentPage - 1) * limit + index + 1,
    },
    {
      header: "Nama Kompetisi",
      align: "left" as const,
      render: (item: Competition) => item.competitionName,
    },
    {
      header: "Kategori",
      render: (item: Competition) => getCategoryLabel(item.category),
    },
    {
      header: "Level",
      render: (item: Competition) => getLevelLabel(item.level),
    },
    {
      header: "Prestasi",
      render: (item: Competition) => getAchievementLabel(item.achievement),
    },
    {
      header: "Tanggal",
      render: (item: Competition) =>
        new Date(item.competitionDate).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        }),
    },
    {
      header: "Bukti",
      render: (item: Competition) =>
        item.proofUrl ? (
          <a
            href={item.proofUrl}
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
    // Sembunyikan kolom Status, Keterangan, dan Aksi jika readOnly = true
    ...(!readOnly
      ? [
          {
            header: "Status",
            render: (item: Competition) => {
              const statusConfig = getCompetitionStatusLabel(item.status);
              return (
                <Badge variant={statusConfig.variant}>
                  {statusConfig.label}
                </Badge>
              );
            },
          },
          {
            header: "Keterangan",
            align: "left" as const,
            render: (item: Competition) => item.rejectionReason || "-",
          },
          {
            header: "Aksi",
            render: (item: Competition) => {
              // Sembunyikan tombol aksi HANYA jika status sudah APPROVED
              if (item.status === "APPROVED") {
                return <span className="text-xs text-gray-400">-</span>;
              }

              return (
                <div className="flex gap-2 justify-center">
                  {/* Tombol Verifikasi (untuk Verifikator/Admin Dojo) */}
                  {onVerify ? (
                    item.status === "PENDING" ? (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => onVerify(item)}
                      >
                        Verifikasi
                      </Button>
                    ) : (
                      <span className="text-xs text-gray-400">-</span>
                    )
                  ) : (
                    /* Tombol Edit & Hapus muncul untuk status PENDING dan REJECTED */
                    <>
                      <Button
                        size="sm"
                        variant="edit"
                        onClick={() =>
                          navigate(
                            `/${routePrefix}/kompetisi/edit/${item.competitionId}`,
                          )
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
                    </>
                  )}
                </div>
              );
            },
          },
        ]
      : []),
  ];

  return (
    <>
      <Table
        data={competitions}
        columns={columns}
        loading={loading}
        keyExtractor={(item) => item.competitionId}
      />

      {!readOnly && (
        <ConfirmDialog
          open={openDialog}
          title="Hapus Kompetisi"
          description={`Apakah Anda yakin ingin menghapus kompetisi "${selectedCompetition?.competitionName}"?`}
          confirmText="Hapus"
          cancelText="Batal"
          danger
          onConfirm={handleDelete}
          onCancel={() => {
            setOpenDialog(false);
            setSelectedCompetition(null);
          }}
        />
      )}
    </>
  );
}
