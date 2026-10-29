import { Input } from "@/components/ui/Input";
import { Select } from "../../ui/Select";
import type { Belt, Role } from "@/types/karateka";

interface StepMembershipProps {
  belt: Belt;
  setBelt: (v: Belt) => void;
  mshNumber: string;
  setMshNumber: (v: string) => void;
  role: Role;
  setRole: (v: Role) => void;
  joinedAt: string;
  setJoinedAt: (v: string) => void;
  isAtLeast12YearsOld: boolean;
  isBlackBelt: boolean;
  type: "register" | "registeredit";
}

export function StepMembership(props: StepMembershipProps) {
  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      <div className="border-b border-gray-100 pb-2">
        <h3 className="font-semibold text-gray-900 text-base">
          Atribut Keanggotaan
        </h3>
        <p className="text-xs text-gray-500">
          Tingkatan sabuk, nomor registrasi, dan peran karateka.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <Select
          label="Tingkat Sabuk"
          value={props.belt}
          onChange={(e) => props.setBelt(e.target.value as Belt)}
        >
          <option value="WHITE_KYU_10">Putih Kyu 10</option>
          <option value="WHITE_KYU_9">Putih Kyu 9</option>
          <option value="YELLOW_KYU_8">Kuning Kyu 8</option>
          <option value="YELLOW_KYU_7">Kuning Kyu 7</option>
          <option value="GREEN_KYU_6">Hijau Kyu 6</option>
          <option value="BLUE_KYU_5">Biru Kyu 5</option>
          <option value="BLUE_KYU_4">Biru Kyu 4</option>
          <option value="BROWN_KYU_3">Coklat Kyu 3</option>
          <option value="BROWN_KYU_2">Coklat Kyu 2</option>
          <option value="BROWN_KYU_1">Coklat Kyu 1</option>
          <option value="BLACK_ONE" disabled={!props.isAtLeast12YearsOld}>
            Hitam DAN I {!props.isAtLeast12YearsOld && "(Min. 12 Tahun)"}
          </option>
          <option value="BLACK_TWO" disabled={!props.isAtLeast12YearsOld}>
            Hitam DAN II {!props.isAtLeast12YearsOld && "(Min. 12 Tahun)"}
          </option>
          <option value="BLACK_THREE" disabled={!props.isAtLeast12YearsOld}>
            Hitam DAN III {!props.isAtLeast12YearsOld && "(Min. 12 Tahun)"}
          </option>
          <option value="BLACK_FOUR" disabled={!props.isAtLeast12YearsOld}>
            Hitam DAN IV {!props.isAtLeast12YearsOld && "(Min. 12 Tahun)"}
          </option>
          <option value="BLACK_FIVE" disabled={!props.isAtLeast12YearsOld}>
            Hitam DAN V {!props.isAtLeast12YearsOld && "(Min. 12 Tahun)"}
          </option>
          <option value="BLACK_SIX" disabled={!props.isAtLeast12YearsOld}>
            Hitam DAN VI {!props.isAtLeast12YearsOld && "(Min. 12 Tahun)"}
          </option>
          <option value="BLACK_SEVEN" disabled={!props.isAtLeast12YearsOld}>
            Hitam DAN VII {!props.isAtLeast12YearsOld && "(Min. 12 Tahun)"}
          </option>
          <option value="BLACK_EIGHT" disabled={!props.isAtLeast12YearsOld}>
            Hitam DAN VIII {!props.isAtLeast12YearsOld && "(Min. 12 Tahun)"}
          </option>
          <option value="BLACK_NINE" disabled={!props.isAtLeast12YearsOld}>
            Hitam DAN IX {!props.isAtLeast12YearsOld && "(Min. 12 Tahun)"}
          </option>
          <option value="BLACK_TEN" disabled={!props.isAtLeast12YearsOld}>
            Hitam DAN X {!props.isAtLeast12YearsOld && "(Min. 12 Tahun)"}
          </option>
        </Select>

        {props.isBlackBelt && (
          <Input
            label="Nomor MSH (Majelis Sabuk Hitam)"
            placeholder="Masukkan nomor MSH"
            value={props.mshNumber}
            onChange={(e) => props.setMshNumber(e.target.value)}
            maxLength={10}
            required
          />
        )}

        {props.type !== "register" && props.type !== "registeredit" && (
          <Select
            label="Role"
            value={props.role}
            onChange={(e) => props.setRole(e.target.value as Role)}
          >
            <option value="MEMBER">Anggota</option>
            {props.isBlackBelt && <option value="COACH">Pelatih</option>}
          </Select>
        )}

        <Input
          type="date"
          label="Tanggal Bergabung dengan Inkai"
          value={props.joinedAt}
          onChange={(e) => props.setJoinedAt(e.target.value)}
          max={todayStr}
          required
        />
      </div>
    </div>
  );
}
