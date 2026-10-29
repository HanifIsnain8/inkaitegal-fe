import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, XCircle, Loader2, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { verifyChangeEmail } from "@/services/authService";

type VerificationStatus = "loading" | "success" | "error";

export default function VerifyChangeEmailPage() {
  const [searchParams] = useSearchParams();

  const [status, setStatus] = useState<VerificationStatus>("loading");

  const [message, setMessage] = useState(
    "Sedang memverifikasi perubahan alamat email Anda...",
  );

  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      setStatus("error");
      setMessage("Token verifikasi perubahan email tidak ditemukan.");
      return;
    }

    const verify = async () => {
      try {
        await verifyChangeEmail(token);

        setStatus("success");
        setMessage(
          "Alamat email Anda berhasil diperbarui. Silakan masuk kembali menggunakan email baru Anda.",
        );
      } catch (error: any) {
        console.error(error);

        setStatus("error");

        setMessage(
          error?.response?.data?.message ||
            "Verifikasi perubahan email gagal. Token mungkin sudah tidak valid atau telah kedaluwarsa.",
        );
      }
    };

    verify();
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 text-center">
          {/* ICON */}
          <div className="flex justify-center mb-6">
            {status === "loading" && (
              <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center">
                <Loader2 size={40} className="text-blue-600 animate-spin" />
              </div>
            )}

            {status === "success" && (
              <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center">
                <CheckCircle2 size={40} className="text-green-600" />
              </div>
            )}

            {status === "error" && (
              <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center">
                <XCircle size={40} className="text-red-600" />
              </div>
            )}
          </div>

          {/* TITLE */}
          <h1 className="text-2xl font-bold text-slate-900">
            {status === "loading" && "Memverifikasi Perubahan Email"}
            {status === "success" && "Email Berhasil Diperbarui"}
            {status === "error" && "Verifikasi Gagal"}
          </h1>

          {/* MESSAGE */}
          <p className="text-sm text-slate-500 mt-3 leading-relaxed">
            {message}
          </p>

          {/* ACTION */}
          {status === "loading" && (
            <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-400">
              <MailCheck size={16} />
              Mohon tunggu...
            </div>
          )}

          {status === "success" && (
            <div className="mt-8 space-y-3">
              <Link to="/login">
                <Button className="w-full h-11">Login Ulang</Button>
              </Link>
            </div>
          )}

          {status === "error" && (
            <div className="mt-8">
              <Link to="/profile">
                <Button variant="outline" className="w-full h-11">
                  Kembali ke Profil
                </Button>
              </Link>
            </div>
          )}

          {/* FOOTER */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-xs text-slate-400">
              Sistem Manajemen Dojo INKAI Kota Tegal
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
