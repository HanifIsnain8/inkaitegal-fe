import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Phone,
  Lock,
  User,
  Building2,
  Mail,
  EyeOff,
  Eye,
} from "lucide-react";
import { createDojo } from "@/services/dojoService";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { toast } from "sonner";

export default function DojoForm() {
  const navigate = useNavigate();
  const [dojoName, setDojoName] = useState("");
  const [location, setLocation] = useState("");
  const [email, setEmail] = useState("");
  const [numberPhone, setNumberPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Auto username generation
  const generatedUsername = useMemo(() => {
    return `dojo${dojoName}`.toLowerCase().replace(/\s+/g, "");
  }, [dojoName]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      await createDojo({
        dojoName: `Dojo ${dojoName}`,
        username: generatedUsername,
        password,
        location,
        email,
        numberPhone,
      });

      navigate("/pusat/dojo");
      toast.success("Dojo berhasil dibuat");
    } catch (error: any) {
      console.error("Gagal membuat dojo:", error);
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-gray-100 p-8 space-y-6"
    >
      <div className="grid md:grid-cols-2 gap-6">
        {/* Name Dojo */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nama Dojo
          </label>

          {/* Input Group */}
          <div className="flex items-center">
            {/* Prefix */}
            <div className="h-12 px-4 rounded-l-xl border border-r-0 border-gray-300 bg-gray-50 flex items-center text-gray-700 font-semibold">
              Dojo
            </div>

            {/* Input */}
            <div className="relative flex-1">
              <Building2
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10"
              />

              <Input
                type="text"
                placeholder="Tulis nama Dojo"
                className="h-12 pl-11 pr-4 rounded-l-none"
                value={dojoName}
                onChange={(e) => setDojoName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Helper Text */}
          {dojoName && (
            <p className="mt-2 text-sm text-gray-500">
              Akan disimpan sebagai:
              <span className="font-semibold text-gray-900 ml-1">
                Dojo {dojoName}
              </span>
            </p>
          )}
        </div>

        {/* Username */}
        <Input
          label="Username Akun"
          type="text"
          value={generatedUsername}
          readOnly
          leftIcon={<User size={18} />}
          className="h-12 bg-gray-50"
          required
        />

        {/* Password */}
        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Masukkan password"
          value={password}
          leftIcon={<Lock size={18} />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-slate-500 hover:text-slate-700"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
          className="h-12"
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
        />

        {/* Location */}
        <Input
          label="Lokasi"
          type="text"
          placeholder="Masukkan alamat dojo"
          value={location}
          leftIcon={<MapPin size={18} />}
          className="h-12"
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        {/* Email */}
        <Input
          label="Email"
          type="email"
          placeholder="Masukkan email"
          value={email}
          leftIcon={<Mail size={18} />}
          className="h-12"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Phone */}
        <Input
          label="Nomor HP"
          type="text"
          placeholder="08xxxxxxxxxx"
          value={numberPhone}
          leftIcon={<Phone size={18} />}
          className="h-12"
          minLength={10}
          maxLength={15}
          onChange={(e) => {
            const value = e.target.value.replace(/[^0-9]/g, "");
            setNumberPhone(value);
          }}
          required
        />
      </div>

      {/* Submit */}
      <div className="flex justify-end gap-3 mt-8">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate("/pusat/dojo")}
        >
          Batal
        </Button>
        <Button type="submit" isLoading={loading}>
          Tambah Dojo
        </Button>
      </div>
    </form>
  );
}
