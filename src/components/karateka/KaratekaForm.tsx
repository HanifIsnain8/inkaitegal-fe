import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { createKarateka, updateKarateka } from "@/services/karatekaService";
import type { Gender, Role, Belt } from "@/types/karateka";
import { Select } from "../ui/Select";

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
    joinedAt: string;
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
  const [role, setRole] = useState<Role>(initialData?.role || "MEMBER");
  const [joinedAt, setjoinedAt] = useState(
    initialData?.joinedAt?.split("T")[0] ||
      new Date().toISOString().split("T")[0],
  );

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
        joinedAt: new Date(joinedAt).toISOString(),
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
        <Select
          label="Jenis Kelamin"
          value={gender}
          onChange={(e) => setGender(e.target.value as Gender)}
        >
          <option value="MALE">Laki-laki</option>
          <option value="FEMALE">Perempuan</option>
        </Select>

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
          placeholder=""
          value={numberPhone}
          onChange={(e) =>
            setNumberPhone(e.target.value.replace(/\D/g, "").slice(0, 15))
          }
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
        <Select
          label="Sabuk"
          value={belt}
          onChange={(e) => setBelt(e.target.value as Belt)}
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
          <option value="BLACK_FOUR">Hitam DAN IV</option>
          <option value="BLACK_FIVE">Hitam DAN V</option>
          <option value="BLACK_SIX">Hitam DAN VI</option>
          <option value="BLACK_SEVEN">Hitam DAN VII</option>
          <option value="BLACK_EIGHT">Hitam DAN VIII</option>
          <option value="BLACK_NINE">Hitam DAN IX</option>
          <option value="BLACK_TEN">Hitam DAN X</option>
        </Select>

        {/* Role */}
        <Select
          label="Role"
          value={role}
          onChange={(e) => setRole(e.target.value as Role)}
        >
          <option value="MEMBER">Anggota</option>
          <option value="COACH">Pelatih</option>
        </Select>

        <Input
          label="Alamat"
          placeholder="Masukkan alamat"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <Input
          type="date"
          label="Tanggal Bergabung"
          value={joinedAt}
          onChange={(e) => setjoinedAt(e.target.value)}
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
