import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, ExternalLink} from "lucide-react";
import { Button } from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import {
  getCompetitionById,
  updateCompetitionStatus,
} from "@/services/competitionService";
import type { Competition } from "@/types/competition";
import {
  getAchievementLabel,
  getCategoryLabel,
  getCompetitionStatusLabel,
  getLevelLabel,
} from "@/utils/competition";
import { useAuth } from "@/context/AuthContext";
import { getRoutePrefix } from "@/lib/route";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function VerifyCompetitionPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const routePrefix = getRoutePrefix(user?.role);

  const [competition, setCompetition] = useState<Competition | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [rejectionReason, setRejectionReason] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // State Dialog Konfirmasi
  const [actionType, setActionType] = useState<"APPROVED" | "REJECTED" | null>(
    null,
  );
  const [isConfirmOpen, setIsConfirmOpen] = useState<boolean>(false);

  useEffect(() => {
    const fetchDetail = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const response = await getCompetitionById(id);
        setCompetition(response.data || response);
      } catch (error) {
        console.error("Gagal memuat detail kompetisi:", error);
        toast.error("Gagal memuat detail data kompetisi");
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  const handleOpenConfirm = (status: "APPROVED" | "REJECTED") => {
    if (status === "REJECTED" && !rejectionReason.trim()) {
      toast.error("Alasan penolakan wajib diisi!");
      return;
    }
    setActionType(status);
    setIsConfirmOpen(true);
  };

  const handleProcessVerification = async () => {
    if (!id || !actionType) return;

    try {
      setIsSubmitting(true);
      await updateCompetitionStatus(id, {
        status: actionType,
        rejectionReason:
          actionType === "REJECTED" ? rejectionReason : undefined,
      });

      toast.success(
        actionType === "APPROVED"
          ? "Prestasi berhasil disetujui!"
          : "Pengajuan prestasi telah ditolak.",
      );
      navigate(`/${routePrefix}/kompetisi`);
    } catch (error: any) {
      console.error("Gagal memperbarui status:", error);
      toast.error(
        error.response?.data?.detail || "Gagal memperbarui status verifikasi.",
      );
    } finally {
      setIsSubmitting(false);
      setIsConfirmOpen(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500">
        Memuat detail kompetisi...
      </div>
    );
  }

  if (!competition) {
    return (
      <div className="p-8 text-center text-gray-500">
        Data kompetisi tidak ditemukan.
      </div>
    );
  }

  const statusConfig = getCompetitionStatusLabel(competition.status);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Link
        to="/dojo/kompetisi"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Kembali
      </Link>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-6">
        {/* Detail Rincian Kompetisi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b border-gray-100 pb-6">
          <div>
            <span className="text-xs text-gray-400 uppercase font-semibold">
              Nama Anggota
            </span>
            <p className="text-base font-medium text-gray-900 mt-1">
              {competition.karateka.name}
            </p>
          </div>
          <div>
            <span className="text-xs text-gray-400 uppercase font-semibold">
              Nama Kompetisi
            </span>
            <p className="text-base font-medium text-gray-900 mt-1">
              {competition.competitionName}
            </p>
          </div>

          <div>
            <span className="text-xs text-gray-400 uppercase font-semibold">
              Status Saat Ini
            </span>
            <div className="mt-1">
              <Badge variant={statusConfig.variant}>{statusConfig.label}</Badge>
            </div>
          </div>

          <div>
            <span className="text-xs text-gray-400 uppercase font-semibold">
              Kategori
            </span>
            <p className="text-sm font-medium text-gray-800 mt-1">
              {getCategoryLabel(competition.category)}
            </p>
          </div>

          <div>
            <span className="text-xs text-gray-400 uppercase font-semibold">
              Level Kejuaraan
            </span>
            <p className="text-sm font-medium text-gray-800 mt-1">
              {getLevelLabel(competition.level)}
            </p>
          </div>

          <div>
            <span className="text-xs text-gray-400 uppercase font-semibold">
              Capaian Prestasi
            </span>
            <p className="text-sm font-medium text-gray-800 mt-1">
              {getAchievementLabel(competition.achievement)}
            </p>
          </div>

          <div>
            <span className="text-xs text-gray-400 uppercase font-semibold">
              Tanggal Pelaksanaan
            </span>
            <p className="text-sm font-medium text-gray-800 mt-1">
              {new Date(competition.competitionDate).toLocaleDateString(
                "id-ID",
                {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                },
              )}
            </p>
          </div>

          <div className="md:col-span-2">
            <span className="text-xs text-gray-400 uppercase font-semibold">
              Berkas / Bukti Sertifikat
            </span>
            <div className="mt-2">
              {competition.proofUrl ? (
                <a
                  href={competition.proofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                >
                  Buka Dokumen Bukti
                  <ExternalLink size={16} />
                </a>
              ) : (
                <p className="text-sm text-gray-400 italic">
                  Tidak ada berkas bukti yang diunggah.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Form Alasan Penolakan & Tombol Eksekusi */}
        {competition.status === "PENDING" ? (
          <div className="space-y-4 pt-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Alasan Penolakan (Wajib diisi jika menolak)
              </label>
              <textarea
                rows={3}
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Tuliskan alasan spesifik apabila pengajuan ini ditolak..."
                className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
              <Button
                variant="danger"
                disabled={isSubmitting}
                onClick={() => handleOpenConfirm("REJECTED")}
                className="flex items-center gap-2"
                size="sm"
              >
                Tolak
              </Button>

              <Button
                variant="primary"
                disabled={isSubmitting}
                onClick={() => handleOpenConfirm("APPROVED")}
                className="flex items-center gap-2"
                size="sm"
              >
                Setujui
              </Button>
            </div>
          </div>
        ) : (
          <div className="p-4 bg-gray-50 rounded-xl text-sm text-gray-600">
            <strong>Catatan:</strong> Pengajuan ini telah diproses dengan status{" "}
            <span className="font-semibold">{statusConfig.label}</span>.
            {competition.rejectionReason && (
              <p className="mt-1 text-red-600">
                Alasan Penolakan: {competition.rejectionReason}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Modal Dialog Konfirmasi Aksi */}
      <ConfirmDialog
        open={isConfirmOpen}
        title={
          actionType === "APPROVED"
            ? "Konfirmasi Persetujuan"
            : "Konfirmasi Penolakan"
        }
        description={
          actionType === "APPROVED"
            ? `Apakah Anda yakin ingin menyetujui pengajuan prestasi "${competition.competitionName}"?`
            : `Apakah Anda yakin ingin menolak pengajuan prestasi "${competition.competitionName}"?`
        }
        confirmText={actionType === "APPROVED" ? "Setujui" : "Tolak"}
        cancelText="Batal"
        danger={actionType === "REJECTED"}
        onConfirm={handleProcessVerification}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </div>
  );
}
