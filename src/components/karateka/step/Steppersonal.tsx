import { useMemo } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "../../ui/Select";
import type { Gender } from "@/types/karateka";

interface StepPersonalProps {
  name: string;
  setName: (v: string) => void;
  gender: Gender;
  setGender: (v: Gender) => void;
  birthPlace: string;
  setBirthPlace: (v: string) => void;
  birthDate: string;
  setBirthDate: (v: string) => void;
  occupation: string;
  setOccupation: (v: string) => void;
  nik: string;
  setNik: (v: string) => void;
  numberPhone: string;
  setNumberPhone: (v: string) => void;
  parentName: string;
  setParentName: (v: string) => void;
}

export function StepPersonal(props: StepPersonalProps) {
  const maxBirthDate = useMemo(() => {
    const date = new Date();
    date.setFullYear(date.getFullYear() - 4);
    return date.toISOString().split("T")[0];
  }, []);

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      <div className="border-b border-gray-100 pb-2">
        <h3 className="font-semibold text-gray-900 text-base">
          Informasi Pribadi
        </h3>
        <p className="text-xs text-gray-500">Data identitas dasar karateka.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-5 items-start">
        <Input
          label="Nama Lengkap"
          placeholder="Masukkan nama"
          value={props.name}
          onChange={(e) => props.setName(e.target.value.toUpperCase())}
          required
          minLength={2}
          maxLength={60}
        />

        <Select
          label="Jenis Kelamin"
          value={props.gender}
          onChange={(e) => props.setGender(e.target.value as Gender)}
        >
          <option value="MALE">Laki-laki</option>
          <option value="FEMALE">Perempuan</option>
        </Select>

        <Input
          label="Tempat Lahir"
          placeholder="Contoh: Tegal"
          value={props.birthPlace}
          onChange={(e) => props.setBirthPlace(e.target.value.toUpperCase())}
          required
          maxLength={30}
        />

        <Input
          type="date"
          label="Tanggal Lahir"
          value={props.birthDate}
          onChange={(e) => props.setBirthDate(e.target.value)}
          required
          max={maxBirthDate}
        />

        <Select
          label="Pekerjaan"
          value={props.occupation}
          onChange={(e) => props.setOccupation(e.target.value)}
        >
          <option value="BELUM_SEKOLAH">Belum / Tidak Sekolah</option>
          <option value="PELAJAR">Pelajar (SD/SMP/SMA)</option>
          <option value="MAHASISWA">Mahasiswa</option>
          <option value="KARYAWAN_SWASTA">Karyawan Swasta</option>
          <option value="PNS">PNS / ASN</option>
          <option value="TNI_POLRI">TNI / POLRI</option>
          <option value="WIRAUSAHA">Wirausaha</option>
          <option value="LAINNYA">Lainnya</option>
        </Select>

        <Input
          type="text"
          label="NIK (Nomor Induk Kependudukan)"
          placeholder="Masukkan 16 digit NIK"
          value={props.nik}
          onChange={(e) => props.setNik(e.target.value.replace(/\D/g, ""))}
          required
          minLength={16}
          maxLength={16}
        />

        <div>
          <Input
            label="No HP Karateka"
            placeholder="Contoh: 08xxxxxxxxx"
            value={props.numberPhone}
            onChange={(e) =>
              props.setNumberPhone(
                e.target.value.replace(/\D/g, "").slice(0, 13),
              )
            }
            minLength={10}
            required
          />
          <p className="mt-1 text-[11px] text-gray-400">
            *Jika belum memiliki No HP pribadi, isikan milik orang tua/wali.
          </p>
        </div>

        <Input
          label="Nama Orang Tua / Wali"
          placeholder="Masukkan nama orang tua/wali"
          value={props.parentName}
          required
          onChange={(e) => props.setParentName(e.target.value.toUpperCase())}
        />
      </div>
    </div>
  );
}
