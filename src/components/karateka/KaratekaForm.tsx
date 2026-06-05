import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { createKarateka, updateKarateka } from "@/services/karatekaService";
import type { Gender, Role, Belt } from "@/types/karateka";

interface Props {
  type: "create" | "edit";
  karatekaId?: string;
  initialData?: {
    name: string;
    gender: Gender;
    birthDate: string;
    address: string;
    numberPhone: string;
    parentName: string;
    parentPhone: string;
    belt: Belt;
    role: Role;
  };
}

export default function KaratekaForm({ type, karatekaId, initialData }: Props) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(initialData?.name || "");
  const [gender, setGender] = useState<Gender>(initialData?.gender || "MALE");
  const [birthDate, setBirthDate] = useState(
    initialData?.birthDate?.split("T")[0] || "",
  );
  const [address, setAddress] = useState(initialData?.address || "");
  const [numberPhone, setNumberPhone] = useState(
    initialData?.numberPhone || "",
  );
  const [parentName, setParentName] = useState(initialData?.parentName || "");
  const [parentPhone, setParentPhone] = useState(
    initialData?.parentPhone || "",
  );
  const [belt, setBelt] = useState<Belt>(initialData?.belt || "WHITE");
  const [role, setRole] = useState<Role>(initialData?.role || "STUDENT");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        name,
        gender,
        birthDate: new Date(birthDate).toISOString(),
        address,
        numberPhone,
        parentName,
        parentPhone,
        belt,
        role,
      };

      if (type === "create") {
        await createKarateka(payload);
      } else {
        await updateKarateka(karatekaId!, payload);
      }

      navigate("/dojo/anggota");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-gray-100 p-8"
    >
      <div className="grid md:grid-cols-2 gap-6">
        {/* Name */}
        <Input
          label="Nama"
          placeholder="Masukkan nama"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        {/* Gender */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Jenis Kelamin
          </label>

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value as Gender)}
            className="w-full h-10 border border-gray-300 rounded-lg px-3"
          >
            <option value="MALE">Laki-laki</option>

            <option value="FEMALE">Perempuan</option>
          </select>
        </div>

        {/* Birth Date */}
        <Input
          type="date"
          label="Tanggal Lahir"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          required
        />

        {/* Number Phone */}
        <Input
          label="No HP"
          value={numberPhone}
          onChange={(e) =>
            setNumberPhone(e.target.value.replace(/\D/g, "").slice(0, 15))
          }
          required
        />

        {/* Parent Name */}
        <Input
          label="Nama Orang Tua"
          value={parentName}
          onChange={(e) => setParentName(e.target.value)}
          required
        />

        {/* Parent Phone */}
        <Input
          label="No HP Orang Tua"
          value={parentPhone}
          onChange={(e) =>
            setParentPhone(e.target.value.replace(/\D/g, "").slice(0, 15))
          }
          required
        />

        {/* Belt */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sabuk
          </label>

          <select
            value={belt}
            onChange={(e) => setBelt(e.target.value as Belt)}
            className="w-full h-10 border border-gray-300 rounded-lg px-3"
          >
            <option value="WHITE">Putih</option>

            <option value="YELLOW_ONE">Kuning I</option>

            <option value="YELLOW_TWO">Kuning II</option>

            <option value="GREEN">Hijau</option>

            <option value="BLUE_ONE">Biru I</option>

            <option value="BLUE_TWO">Biru II</option>

            <option value="BROWN_ONE">Coklat I</option>

            <option value="BROWN_TWO">Coklat II</option>

            <option value="BROWN_THREE">Coklat III</option>

            <option value="BLACK_ONE">Hitam DAN I</option>

            <option value="BLACK_TWO">Hitam DAN II</option>

            <option value="BLACK_THREE">Hitam DAN III</option>
          </select>
        </div>

        {/* Role */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Role
          </label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
            className="w-full h-10 border border-gray-300 rounded-lg px-3"
          >
            <option value="STUDENT">Murid</option>

            <option value="INSTRUCTOR">Pelatih</option>
          </select>
        </div>
      </div>

      {/* Address */}
      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Alamat
        </label>

        <textarea
          rows={4}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3"
          required
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 mt-8">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate("/dojo/anggota")}
        >
          Batal
        </Button>

        <Button type="submit" isLoading={loading}>
          {type === "create" ? "Tambah Anggota" : "Simpan"}
        </Button>
      </div>
    </form>
  );
}
