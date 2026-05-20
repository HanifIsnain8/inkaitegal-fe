import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";


const DUMMY_USERS = [
  {
    id: "1",
    email: "pusat@dojo.id",
    password: "pusat123",
    nama: "Budi Santoso",
    role: "admin-pusat" as const,
  },
  {
    id: "2",
    email: "jaksel@dojo.id",
    password: "dojo123",
    nama: "Rina Kusuma",
    role: "admin-dojo" as const,
    dojoId: "dojo-jaksel",
    dojoNama: "Dojo Jakarta Selatan",
  },
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const foundUser = DUMMY_USERS.find(
      (user) => user.email === email && user.password === password,
    );

    if (!foundUser) {
      setError("Email atau password salah");
      setIsLoading(false);
      return;
    }

    login({
      id: foundUser.id,
      nama: foundUser.nama,
      role: foundUser.role,
      dojoId: foundUser.dojoId,
      dojoNama: foundUser.dojoNama,
    });

    if (foundUser.role === "admin-pusat") {
      navigate("/pusat/dashboard");
    } else {
      navigate("/dojo/dashboard");
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex">

      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/30 z-10" />

        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-red-500/20 blur-3xl rounded-full" />
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-orange-500/20 blur-3xl rounded-full" />
        </div>

        <div className="relative z-20 flex flex-col justify-center px-20 text-white">
          <div className="mb-8">
            <div className="w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-2xl">
              <img
                src="/assets/logo.png"
                alt="logo"
                className="w-16 h-16 object-contain"
              />
            </div>
          </div>

          <h1 className="text-5xl font-bold leading-tight mb-6">
            Sistem Manajemen
            <br />
            Dojo Inkai
          </h1>

          <p className="text-lg text-slate-300 leading-relaxed mb-10 max-w-lg">
            Platform manajemen dojo modern untuk membantu administrasi anggota,
            latihan, dan pengelolaan dojo Inkai Kota Tegal.
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex justify-center mb-8">
            <div className="w-24 h-24 rounded-3xl bg-white shadow-xl flex items-center justify-center">
              <img
                src="/logo.png"
                alt="logo"
                className="w-16 h-16 object-contain"
              />
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 border border-slate-200">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-2">
                Selamat Datang
              </h2>

              <p className="text-slate-500">Silahkan login untuk melanjutkan</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-sm font-medium text-slate-700 mb-2 block">
                  Email
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <Input
                    type="email"
                    placeholder="Masukkan email"
                    className="h-12 pl-11 pr-4"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700 mb-2 block">
                  Password
                </label>

                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Masukkan password"
                    className="h-12 pl-11 pr-12 "
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 transition"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
                  {error}
                </div>
              )}

              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium transition"
                >
                  Lupa Password?
                </Link>
              </div>

              <Button
                type="submit"
                isLoading={isLoading}
                className="w-full h-12"
              >
                {isLoading ? "Loading..." : "Login"}
              </Button>
            </form>

            <div className="mt-8 text-center text-sm text-slate-500">
              © 2026 Inkai Kota Tegal
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
