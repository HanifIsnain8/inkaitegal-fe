import { useEffect, useState, useMemo } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { X } from "lucide-react";
import REGION_DATA from "@/utils/region";
import type { Karateka } from "@/types/karateka";

interface Props {
  open: boolean;
  karateka: Karateka | null;
  onClose: () => void;
  onSubmit: (data: Record<string, any>) => Promise<void>;
}

export default function EditPersonalInfoModal({
  open,
  karateka,
  onClose,
  onSubmit,
}: Props) {
  const [loading, setLoading] = useState(false);

  // Form States
  const [occupation, setOccupation] = useState("PELAJAR");
  const [parentName, setParentName] = useState("");
  const [numberPhone, setNumberPhone] = useState("");

  // Address States
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [subDistrict, setSubDistrict] = useState("");
  const [streetAddress, setStreetAddress] = useState("");

  // Helper Parse Alamat
  const parsedAddress = useMemo(() => {
    if (!karateka?.address) {
      return { streetAddress: "", subDistrict: "", district: "", city: "" };
    }
    const parts = karateka.address.split(",").map((s) => s.trim());
    if (parts.length >= 4) {
      return {
        streetAddress: parts.slice(0, parts.length - 3).join(", "),
        subDistrict: parts[parts.length - 3].replace(/^Kel\.\s*/i, ""),
        district: parts[parts.length - 2].replace(/^Kec\.\s*/i, ""),
        city: parts[parts.length - 1],
      };
    }
    return {
      streetAddress: karateka.address,
      subDistrict: "",
      district: "",
      city: "",
    };
  }, [karateka?.address]);

  useEffect(() => {
    if (karateka && open) {
      setOccupation(karateka.occupation || "PELAJAR");
      setParentName(karateka.parentName || "");
      setNumberPhone(karateka.numberPhone || "");
      setCity(parsedAddress.city);
      setDistrict(parsedAddress.district);
      setSubDistrict(parsedAddress.subDistrict);
      setStreetAddress(parsedAddress.streetAddress);
    }
  }, [karateka, open, parsedAddress]);

  // Options Daerah
  const districtOptions = useMemo(() => {
    return city && REGION_DATA[city] ? Object.keys(REGION_DATA[city]) : [];
  }, [city]);

  const subDistrictOptions = useMemo(() => {
    return city && district && REGION_DATA[city]?.[district]
      ? REGION_DATA[city][district]
      : [];
  }, [city, district]);

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCity(e.target.value);
    setDistrict("");
    setSubDistrict("");
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setDistrict(e.target.value);
    setSubDistrict("");
  };

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const fullAddress = [
      streetAddress,
      subDistrict ? `Kel. ${subDistrict}` : "",
      district ? `Kec. ${district}` : "",
      city,
    ]
      .filter(Boolean)
      .join(", ");

    const payload: Record<string, any> = {};

    if (occupation !== karateka?.occupation) payload.occupation = occupation;
    if (parentName !== karateka?.parentName) payload.parentName = parentName;
    if (numberPhone !== karateka?.numberPhone)
      payload.numberPhone = numberPhone;
    if (fullAddress !== karateka?.address) payload.address = fullAddress;

    try {
      setLoading(true);
      await onSubmit(payload);
      onClose();
    } catch (error) {
      console.error("Gagal mengubah informasi pribadi:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="w-full max-w-xl bg-white rounded-2xl border border-gray-100 shadow-2xl p-6 my-8 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">
              Edit Informasi Pribadi
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Perbarui pekerjaan, kontak, dan alamat tempat tinggal.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* PEKERJAAN */}
          <Select
            label="Pekerjaan"
            value={occupation}
            onChange={(e) => setOccupation(e.target.value)}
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

          {/* NAMA ORANG TUA / WALI */}
          <Input
            label="Nama Orang Tua / Wali"
            placeholder="Masukkan nama orang tua/wali"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            required
          />

          {/* NO HP */}
          <div>
            <Input
              type="tel"
              label="No. Handphone"
              placeholder="Contoh: 08xxxxxxxxx"
              value={numberPhone}
              onChange={(e) =>
                setNumberPhone(e.target.value.replace(/\D/g, "").slice(0, 13))
              }
              minLength={10}
              required
            />
            <p className="mt-1 text-[11px] text-gray-400">
              *Jika belum memiliki No HP pribadi, isikan milik orang tua/wali.
            </p>
          </div>

          {/* SECTION ALAMAT LENGKAP */}
          <div className="space-y-4 pt-2 border-t border-gray-100">
            <label className="text-sm font-semibold text-gray-700 block">
              Alamat Tempat Tinggal
            </label>

            <div className="grid sm:grid-cols-2 gap-4">
              <Select
                label="Kota / Kabupaten"
                value={city}
                onChange={handleCityChange}
                required
              >
                <option value="">Pilih Kota/Kabupaten</option>
                {Object.keys(REGION_DATA).map((cityName) => (
                  <option key={cityName} value={cityName}>
                    {cityName}
                  </option>
                ))}
              </Select>

              <Select
                label="Kecamatan"
                value={district}
                onChange={handleDistrictChange}
                disabled={!city}
                required
              >
                <option value="">
                  {city
                    ? "Pilih Kecamatan"
                    : "Pilih Kota/Kabupaten terlebih dahulu"}
                </option>
                {districtOptions.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </Select>
            </div>

            <Select
              label="Kelurahan / Desa"
              value={subDistrict}
              onChange={(e) => setSubDistrict(e.target.value)}
              disabled={!district}
              required
            >
              <option value="">
                {district
                  ? "Pilih Kelurahan/Desa"
                  : "Pilih Kecamatan terlebih dahulu"}
              </option>
              {subDistrictOptions.map((subDist) => (
                <option key={subDist} value={subDist}>
                  {subDist}
                </option>
              ))}
            </Select>

            <Input
              label="Jalan / RT / RW / No. Rumah"
              placeholder="Contoh: Jl. Merpati No. 12 RT 01/RW 02"
              value={streetAddress}
              onChange={(e) => setStreetAddress(e.target.value)}
              required
              maxLength={150}
            />
          </div>

          {/* TOMBOL AKSI */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Batal
            </Button>
            <Button type="submit" isLoading={loading}>
              Simpan Perubahan
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
