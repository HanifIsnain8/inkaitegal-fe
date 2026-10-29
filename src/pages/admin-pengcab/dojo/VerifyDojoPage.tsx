import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Building2,
  Phone,
  MapPin,
  Calendar,
  ArrowLeft,
  Info,
  Clock,
  ShieldAlert,
} from "lucide-react";
import { toast } from "sonner";

import { getDojoById, updateDojoStatus } from "@/services/dojoService";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { getRoutePrefix } from "@/lib/route";
import type { Dojo, DojoStatus } from "@/types/dojo";

export default function VerifyDojoPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const routePrefix = getRoutePrefix(user?.role);

  const [dojo, setDojo] = useState<Dojo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);

  // State Modal
  const [showRejectModal, setShowRejectModal] = useState<boolean>(false);
  const [rejectionReason, setRejectionReason] = useState<string>("");

  const fetchDojoDetail = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const response = await getDojoById(id);
      setDojo(response);
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Gagal mengambil detail data dojo",
      );
      navigate(`/${routePrefix}/pendaftaran`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDojoDetail();
  }, [id]);

  const handleUpdateStatus = async (status: DojoStatus, reason?: string) => {
    if (!id) return;

    try {
      setSubmitting(true);
      await updateDojoStatus(id, status, reason);

      toast.success(
        status === "ACTIVE"
          ? "Dojo berhasil disetujui & diaktifkan!"
          : "Pendaftaran dojo telah ditolak.",
      );
      navigate(`/${routePrefix}/pendaftaran`);
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Gagal memperbarui status dojo",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleRejectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectionReason.trim()) {
      toast.error("Alasan penolakan wajib diisi!");
      return;
    }
    handleUpdateStatus("REJECTED", rejectionReason);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <p className="text-gray-500 font-medium animate-pulse">
          Memuat data dojo...
        </p>
      </div>
    );
  }

  if (!dojo) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Top Bar / Back Button */}
      <Link
        to="/pusat/dojo"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Kembali
      </Link>

      {/* Header Info Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-6 text-white shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 bg-white/10 text-white/90 text-xs rounded-full mb-2 backdrop-blur-sm">
              Verifikasi Dojo
            </span>
            <h1 className="text-2xl font-bold">{dojo.dojoName}</h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-blue-100 bg-white/10 px-3 py-2 rounded-xl backdrop-blur-sm self-start md:self-auto">
            <Clock size={14} />
            <span>
              Diajukan:{" "}
              {dojo.createdAt
                ? new Date(dojo.createdAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : "-"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Details Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center gap-2">
          <Info size={18} className="text-blue-600" />
          <h3 className="text-base font-semibold text-gray-900">
            Informasi Pendaftaran
          </h3>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/50">
                <Building2
                  size={18}
                  className="text-gray-400 mt-0.5 shrink-0"
                />
                <div>
                  <p className="text-xs text-gray-500 font-medium">Nama Dojo</p>
                  <p className="text-sm font-semibold text-gray-900 mt-0.5">
                    {dojo.dojoName}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/50">
                <Phone size={18} className="text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 font-medium">
                    Nomor Telepon
                  </p>
                  <p className="text-sm font-semibold text-gray-900 mt-0.5">
                    {dojo.numberPhone || "-"}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/50">
                <MapPin size={18} className="text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 font-medium">
                    Alamat Lengkap
                  </p>
                  <p className="text-sm font-semibold text-gray-900 mt-0.5">
                    {dojo.address || "-"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/50">
                <Calendar size={18} className="text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 font-medium">
                    Jadwal Latihan
                  </p>
                  {Array.isArray(dojo.trainingInfo) &&
                  dojo.trainingInfo.length > 0 ? (
                    <ul className="text-sm text-gray-900 font-semibold list-disc list-inside mt-0.5 space-y-0.5">
                      {dojo.trainingInfo.map((info, idx) => (
                        <li key={idx}>{info}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm font-semibold text-gray-900 mt-0.5">
                      -
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Deskripsi */}
          <div className="pt-2">
            <p className="text-xs text-gray-500 font-medium mb-1.5">
              Deskripsi Dojo
            </p>
            <div className="text-sm text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-100 leading-relaxed">
              {dojo.description || "Tidak ada deskripsi."}
            </div>
          </div>
        </div>

        {/* Bottom Actions Bar */}
        <div className="p-6 bg-gray-50/80 border-t border-gray-100 flex items-center justify-end gap-3">
          <Button
            variant="danger"
            onClick={() => setShowRejectModal(true)}
            disabled={submitting}
          >
            Tolak
          </Button>
          <Button
            variant="primary"
            onClick={() => handleUpdateStatus("ACTIVE")}
            isLoading={submitting}
          >
            Setujui & Aktifkan
          </Button>
        </div>
      </div>

      {/* Modal Penolakan */}
      {showRejectModal && (
        <div className="fixed inset-0 z-50 bg-black/50  flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-gray-100">
            <div className="flex items-center gap-2 text-red-600">
              <ShieldAlert size={20} />
              <h3 className="text-lg font-bold text-gray-900">
                Tolak Pendaftaran Dojo
              </h3>
            </div>
            <p className="text-sm text-gray-500">
              Berikan alasan penolakan pendaftaran untuk <b>{dojo.dojoName}</b>.
            </p>

            <form onSubmit={handleRejectSubmit} className="space-y-4">
              <textarea
                rows={4}
                required
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Tuliskan alasan penolakan secara jelas di sini..."
                className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all resize-none"
              />

              <div className="flex justify-end gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowRejectModal(false)}
                >
                  Batal
                </Button>
                <Button type="submit" variant="danger" isLoading={submitting}>
                  Kirim Penolakan
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
