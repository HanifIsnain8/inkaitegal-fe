import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { forgotPassword } from "@/services/authService";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      await forgotPassword({
        email,
      });

      setSuccess(true);
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ?? "Gagal mengirim email reset password.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
        {!success ? (
          <>
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">
                <Mail className="w-8 h-8 text-blue-600" />
              </div>
            </div>

            <h1 className="text-2xl font-black text-center text-gray-900">
              Lupa Password
            </h1>

            <p className="text-center text-sm text-gray-500 mt-2 mb-8 leading-relaxed">
              Masukkan email yang terdaftar. Kami akan mengirimkan tautan untuk
              mengatur ulang password Anda.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Email"
                type="email"
                required
                placeholder="emailsaya@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                minLength={5}
                maxLength={50}
              />

              <Button type="submit" className="w-full h-11" isLoading={loading}>
                Kirim Tautan Reset Password
              </Button>
            </form>

            <Link
              to="/login"
              className="mt-6 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft size={16} />
              Kembali ke Login
            </Link>
          </>
        ) : (
          <>
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
            </div>

            <h1 className="text-2xl font-black text-center text-gray-900">
              Email Berhasil Dikirim
            </h1>

            <p className="text-center text-sm text-gray-500 mt-3 leading-relaxed">
              Kami telah mengirimkan tautan untuk mengatur ulang password ke
              email berikut:
            </p>

            <p className="text-center font-semibold text-gray-900 mt-2">
              {email}
            </p>

            <p className="text-center text-sm text-gray-500 mt-6">
              Silakan periksa inbox atau folder spam pada email Anda.
            </p>

            <Link to="/login">
              <Button className="w-full mt-8">Kembali ke Login</Button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
