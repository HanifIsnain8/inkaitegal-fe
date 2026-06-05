import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Phone, Lock, User, Building2 } from "lucide-react";
import { createDojo } from "@/services/dojoService";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";

export default function DojoForm() {
  const navigate = useNavigate();
  const [dojoName, setDojoName] = useState("");
  const [location, setLocation] = useState("");
  const [numberPhone, setNumberPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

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
        numberPhone,
      });

      navigate("/pusat/dojo");
    } catch (error) {
      console.error("Gagal membuat dojo:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-gray-100 p-8 space-y-6"
    >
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
              placeholder="Harkat"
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
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Username Akun
        </label>

        <div className="relative">
          <User
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10"
          />

          <Input
            type="text"
            value={generatedUsername}
            readOnly
            className="h-12 pl-11 pr-4 bg-gray-50"
          />
        </div>
      </div>

      {/* Password */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Password
        </label>

        <div className="relative">
          <Lock
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10"
          />

          <Input
            type="text"
            placeholder="Masukkan password"
            className="h-12 pl-11 pr-4"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
      </div>

      {/* Location */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Lokasi
        </label>

        <div className="relative">
          <MapPin
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10"
          />

          <Input
            type="text"
            placeholder="Masukkan lokasi dojo"
            className="h-12 pl-11 pr-4"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
        </div>
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Nomor HP
        </label>

        <div className="relative">
          <Phone
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10"
          />

          <Input
            type="text"
            placeholder="08xxxxxxxxxx"
            className="h-12 pl-11 pr-4"
            value={numberPhone}
            maxLength={15}
            onChange={(e) => {
              // hanya angka
              const value = e.target.value.replace(/[^0-9]/g, "");

              setNumberPhone(value);
            }}
            required
          />
        </div>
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
