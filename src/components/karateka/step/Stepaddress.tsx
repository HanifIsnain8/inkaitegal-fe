import { useMemo } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "../../ui/Select";
import REGION_DATA from "@/utils/region";

interface StepAddressProps {
  city: string;
  setCity: (v: string) => void;
  district: string;
  setDistrict: (v: string) => void;
  subDistrict: string;
  setSubDistrict: (v: string) => void;
  streetAddress: string;
  setStreetAddress: (v: string) => void;
}

export function StepAddress(props: StepAddressProps) {
  const districtOptions = useMemo(() => {
    return props.city && REGION_DATA[props.city]
      ? Object.keys(REGION_DATA[props.city])
      : [];
  }, [props.city]);

  const subDistrictOptions = useMemo(() => {
    return props.city &&
      props.district &&
      REGION_DATA[props.city]?.[props.district]
      ? REGION_DATA[props.city][props.district]
      : [];
  }, [props.city, props.district]);

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    props.setCity(e.target.value);
    props.setDistrict("");
    props.setSubDistrict("");
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    props.setDistrict(e.target.value);
    props.setSubDistrict("");
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      <div className="border-b border-gray-100 pb-2">
        <h3 className="font-semibold text-gray-900 text-base">
          Alamat Tempat Tinggal
        </h3>
        <p className="text-xs text-gray-500">
          Rincian domisili atau tempat tinggal karateka.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <Select
          label="Kota / Kabupaten"
          value={props.city}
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
          value={props.district}
          onChange={handleDistrictChange}
          disabled={!props.city}
          required
        >
          <option value="">
            {props.city
              ? "Pilih Kecamatan"
              : "Pilih Kota/Kabupaten terlebih dahulu"}
          </option>
          {districtOptions.map((dist) => (
            <option key={dist} value={dist}>
              {dist}
            </option>
          ))}
        </Select>

        <Select
          label="Kelurahan / Desa"
          value={props.subDistrict}
          onChange={(e) => props.setSubDistrict(e.target.value)}
          disabled={!props.district}
          required
        >
          <option value="">
            {props.district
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
          value={props.streetAddress}
          onChange={(e) => props.setStreetAddress(e.target.value)}
          required
          maxLength={150}
        />
      </div>
    </div>
  );
}
