import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, User } from "lucide-react";
import { loginService } from "@/services/authService";
import { toast } from "sonner";

export default function Login() {
  const [username, setUsername] = useState("");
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

    try {
      const result = await loginService({
        username,
        password,
      });

      localStorage.setItem("access_token", result.access_token);

      login({
        userId: result.data.userId,
        username: result.data.username,
        email: result.data.email,
        role: result.data.role,
        dojo: result.data.dojo,
        karateka: result.data.karateka,
      });

      if (result.data.role === "ADMIN_PENGCAB") {
        navigate("/pusat/dashboard");
      } else if (result.data.role === "ADMIN_DOJO") {
        navigate("/dojo/dashboard");
      } else if (result.data.role === "COACH") {
        navigate("/pelatih/dashboard");
      } else if (result.data.role === "MEMBER") {
        navigate("/anggota/dashboard");
      }

      toast.success("Login berhasil");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Login gagal");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex">
      {/* Left Side */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/30 z-10" />

        {/* Blur Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-red-500/20 blur-3xl rounded-full" />

          <div className="absolute bottom-20 right-20 w-72 h-72 bg-orange-500/20 blur-3xl rounded-full" />
        </div>

        {/* Content */}
        <div className="relative z-20 flex flex-col justify-center px-20 text-white">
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

      {/* Right Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 border border-slate-200">
            {/* Header */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-2">
                Selamat Datang
              </h2>

              <p className="text-slate-500">Silahkan login untuk melanjutkan</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username */}

              <Input
                type="text"
                label="Username"
                placeholder="Masukkan username"
                className="h-12"
                value={username}
                leftIcon={<User size={18} />}
                onChange={(e) => setUsername(e.target.value)}
                minLength={8}
                maxLength={30}
                required
              />

              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan password"
                className="h-12"
                value={password}
                leftIcon={<Lock size={18} />}
                onChange={(e) => setPassword(e.target.value)}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="flex items-center"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
                minLength={8}
                maxLength={32}
                required
              />

              {/* Error */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
                  {error}
                </div>
              )}

              {/* Forgot Password  */}
              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium transition"
                >
                  Lupa Password?
                </Link>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                isLoading={isLoading}
                className="w-full h-12"
              >
                {isLoading ? "Loading..." : "Login"}
              </Button>
            </form>

            {/* Footer */}
            <div className="mt-8 text-center text-sm text-slate-500">
              © 2026 Inkai Kota Tegal
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
