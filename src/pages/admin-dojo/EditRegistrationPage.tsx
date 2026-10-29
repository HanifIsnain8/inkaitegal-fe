import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { XCircle, ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";

import DojoForm from "@/components/dojo/DojoForm"; // Sesuaikan path komponen DojoForm kamu
import { getDojoById } from "@/services/dojoService"; // Service ambil data dojo

export default function EditRegistrationPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [dojoData, setDojoData] = useState<any>(null);

  useEffect(() => {
    const fetchDojoDetail = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const res = await getDojoById(id);

        // Simpan data dojo
        setDojoData(res);
      } catch (error: any) {
        console.error("Gagal mengambil data dojo:", error);
        toast.error("Gagal memuat data pendaftaran dojo");
      } finally {
        setLoading(false);
      }
    };

    fetchDojoDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-3">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        <p className="text-sm text-gray-500">Memuat data pendaftaran...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header Halaman */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            Perbaiki Data Pendaftaran Dojo
          </h1>
          <p className="text-xs text-gray-500">
            Perbarui data di bawah ini sesuai dengan catatan perbaikan dari
            Admin.
          </p>
        </div>
      </div>

      {/* BANNER STATUS: REJECTED & ALASAN PENOLAKAN */}
      <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start gap-4">
        <div className="p-2.5 bg-rose-100 text-rose-700 rounded-xl shrink-0">
          <XCircle className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-semibold text-rose-900">
            Pendaftaran Ditolak
          </h3>
          <p className="text-sm text-rose-700 mt-1">
            Pendaftaran Dojo Anda sebelumnya ditolak oleh Admin. Silakan periksa
            email anda.
          </p>
        </div>
      </div>

      {/* FORM PERBAIKAN DATA DOJO */}
      <DojoForm type="edit" initialData={dojoData} />
    </div>
  );
}
