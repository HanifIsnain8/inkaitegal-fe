import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { createKarateka, updateKarateka } from "@/services/karatekaService";
import type { Gender, Role, Belt } from "@/types/karateka";
import { Select } from "../ui/Select";
import { toast } from "sonner";

interface Props {
  type: "create" | "edit";
  karatekaId?: string;
  initialData?: {
    name: string;
    photoUrl?: string;
    gender: Gender;
    birthPlace: string;
    birthDate: string;
    address: string;
    numberPhone?: string;
    parentName: string;
    parentPhone: string;
    belt: Belt;
    mshNumber?: string;
    role: Role;
    joinedAt: string;
  };
}

export default function KaratekaForm({ type, karatekaId, initialData }: Props) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(initialData?.name || "");
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>(
    initialData?.photoUrl || "",
  );
  const [gender, setGender] = useState<Gender>(initialData?.gender || "MALE");
  const [birthPlace, setBirthPlace] = useState(initialData?.birthPlace || "");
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
  const [mshNumber, setMshNumber] = useState(initialData?.mshNumber || "");
  const [role, setRole] = useState<Role>(initialData?.role || "MEMBER");
  const [joinedAt, setjoinedAt] = useState(
    initialData?.joinedAt?.split("T")[0] ||
      new Date().toISOString().split("T")[0],
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const MAX_SIZE = 0.5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      toast.error("Ukuran foto terlalu besar. Maksimal adalah 500KB (0.5MB)");
      e.target.value = "";
      setPhoto(null);
      setPhotoPreview(initialData?.photoUrl || "");
      return;
    }

    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        name,
        gender,
        birthPlace,
        birthDate: new Date(birthDate).toISOString(),
        address,
        numberPhone,
        parentName,
        parentPhone,
        belt,
        mshNumber,
        role,
        joinedAt: new Date(joinedAt).toISOString(),
        photo: photo ?? undefined,
      };

      if (type === "create") {
        await createKarateka(payload);
      } else {
        await updateKarateka(karatekaId!, payload);
      }

      navigate("/dojo/anggota");
      toast.success("Data anggota berhasil disimpan");
    } catch (error: any) {
      console.error(error);
      toast.error(
        error.response?.data?.message ||
          "Terjadi kesalahan saat menyimpan data",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-gray-100 p-8 max-w-6xl mx-auto shadow-sm space-y-8"
    >
      {/* SECTION 1: INFORMASI PRIBADI */}
      <div className="space-y-5">
        <div className="border-b border-gray-100 pb-2">
          <h3 className="font-semibold text-gray-900 text-base">
            Informasi Pribadi
          </h3>
          <p className="text-xs text-gray-500">
            Data identitas dasar dari anggota karateka.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 items-start">
          {/* Name */}
          <Input
            label="Nama Lengkap"
            placeholder="Masukkan nama"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <div>
            <div className="flex justify-between items-baseline mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Foto Anggota
              </label>
              <span className="text-[11px] text-gray-400">
                Format: JPG, JPEG, PNG (Maks. 500KB)
              </span>
            </div>

            <div className="flex items-center gap-4 border border-gray-200 rounded-xl p-2 bg-gray-50/50">
              <div className="w-12 h-12 rounded-full border border-gray-200 bg-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0 shadow-sm">
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <svg
                    className="w-6 h-6 text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                )}
              </div>
              <input
                type="file"
                accept="image/png, image/jpeg, image/jpg"
                onChange={handleFileChange}
                className="block w-full text-xs text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-white file:text-gray-700 hover:file:bg-gray-100 file:shadow-sm file:cursor-pointer cursor-pointer"
              />
            </div>
          </div>

          {/* Gender */}
          <Select
            label="Jenis Kelamin"
            value={gender}
            onChange={(e) => setGender(e.target.value as Gender)}
          >
            <option value="MALE">Laki-laki</option>
            <option value="FEMALE">Perempuan</option>
          </Select>

          {/* Birth Place */}
          <Input
            label="Tempat Lahir"
            placeholder="Contoh: Jakarta"
            value={birthPlace}
            onChange={(e) => setBirthPlace(e.target.value)}
            required
          />

          {/* Birth Date */}
          <Input
            type="date"
            label="Tanggal Lahir"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            required
          />

          <Input
            label="Alamat Tinggal"
            placeholder="Contoh: Jl. Contoh No. 1"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>
      </div>

      {/* SECTION 2: KONTAK & ORANG TUA */}
      <div className="space-y-5">
        <div className="border-b border-gray-100 pb-2">
          <h3 className="font-semibold text-gray-900 text-base">
            Kontak & Wali
          </h3>
          <p className="text-xs text-gray-500">
            Informasi nomor telepon aktif dan penanggung jawab.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {/* Number Phone */}
          <Input
            label="No HP Anggota"
            placeholder="Contoh: 08xxxxxxxxx"
            value={numberPhone}
            onChange={(e) =>
              setNumberPhone(e.target.value.replace(/\D/g, "").slice(0, 15))
            }
          />

          {/* Parent Name */}
          <Input
            label="Nama Orang Tua / Wali"
            value={parentName}
            placeholder="Masukkan nama orang tua"
            onChange={(e) => setParentName(e.target.value)}
            required
          />

          {/* Parent Phone */}
          <Input
            label="No HP Orang Tua / Wali"
            placeholder="Contoh: 08xxxxxxxxx"
            value={parentPhone}
            onChange={(e) =>
              setParentPhone(e.target.value.replace(/\D/g, "").slice(0, 15))
            }
            required
          />
        </div>
      </div>

      {/* SECTION 3: DATA DOJO */}
      <div className="space-y-5">
        <div className="border-b border-gray-100 pb-2">
          <h3 className="font-semibold text-gray-900 text-base">
            Atribut Keanggotaan
          </h3>
          <p className="text-xs text-gray-500">Tingkatan sabuk.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Belt */}
          <Select
            label="Tingkat Sabuk"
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

          {/* MSH Number */}
          <Input
            label="Nomor MSH (Majelis Sabuk Hitam)"
            placeholder="Kosongkan jika bukan Sabuk Hitam"
            value={mshNumber}
            onChange={(e) => setMshNumber(e.target.value.replace(/\D/g, ""))}
          />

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
            type="date"
            label="Tanggal Bergabung"
            value={joinedAt}
            onChange={(e) => setjoinedAt(e.target.value)}
            required
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate("/dojo/anggota")}
        >
          Batal
        </Button>

        <Button type="submit" isLoading={loading}>
          {type === "create" ? "Tambah Anggota" : "Simpan Perubahan"}
        </Button>
      </div>
    </form>
  );
}
