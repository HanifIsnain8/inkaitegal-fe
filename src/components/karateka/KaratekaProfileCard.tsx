import { User, Phone } from "lucide-react";
import BeltBadge from "@/components/ui/BeltBadge";
import Badge from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import InfoItem from "@/components/ui/InfoItem";
import { calculateAge } from "@/utils/date";
import type { Karateka } from "@/types/karateka";

interface KaratekaProfileCardProps {
  karateka: Karateka;
  readOnly?: boolean;
  onEdit?: () => void;
  onToggleStatus?: () => void;
}

export default function KaratekaProfileCard({
  karateka,
  readOnly = false,
  onEdit,
  onToggleStatus,
}: KaratekaProfileCardProps) {
  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const isCoach = karateka.user?.role === "COACH";
  const isActive = karateka.status === "ACTIVE";

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Profil Utama & Status */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex flex-col items-center text-center">
            {/* Frame Foto Profile */}
            <div className="relative">
              <div className="w-28 h-28 rounded-lg ring-4 ring-blue-50 border border-gray-200 overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-md">
                {karateka.photoUrl ? (
                  <img
                    src={karateka.photoUrl}
                    alt={karateka.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-white text-2xl font-bold tracking-wider">
                    {getInitials(karateka.name)}
                  </span>
                )}
              </div>
            </div>

            <h1 className="text-xl font-bold text-gray-900 mt-4 leading-snug">
              {karateka.name}
            </h1>

            <p className="text-xs font-medium text-gray-400 mt-1">
              {karateka.dojo?.dojoName || "Dojo Tidak Terdaftar"}
            </p>

            {!readOnly && (
              <div className="flex items-center gap-2 mt-5 w-full">
                <Button
                  variant="edit"
                  size="sm"
                  onClick={onEdit}
                  className="flex-1"
                >
                  Edit
                </Button>
                <Button
                  variant={isActive ? "danger" : "success"}
                  size="sm"
                  onClick={onToggleStatus}
                  className="flex-1"
                >
                  {isActive ? "Nonaktifkan" : "Aktifkan"}
                </Button>
              </div>
            )}
          </div>

          <div className="border-t border-gray-100 mt-6 pt-5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">Sabuk</span>
              <BeltBadge belt={karateka.belt} />
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">Role</span>
              <Badge variant={isCoach ? "info" : "success"}>
                {isCoach ? "Pelatih" : "Anggota"}
              </Badge>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">
                Status Keanggotaan
              </span>
              <Badge variant={isActive ? "success" : "danger"}>
                {isActive ? "Aktif" : "Nonaktif"}
              </Badge>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">No MSH</span>
              <span className="font-semibold text-gray-800">
                {karateka.mshNumber || "-"}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">Afiliasi Dojo</span>
              <span className="font-semibold text-gray-800 text-right">
                {karateka.dojo?.dojoName || "-"}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">Bergabung Inkai</span>
              <span className="font-semibold text-gray-800 text-right">
                {karateka.joinedAt
                  ? new Date(karateka.joinedAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : "-"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Informasi Detail */}
      <div className="lg:col-span-2 space-y-6">
        {/* Informasi Pribadi */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-gray-100 text-gray-900">
            <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
              <User size={20} />
            </div>
            <h2 className="text-base font-bold">Informasi Pribadi</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <InfoItem label="NIK" value={karateka.nik || "-"} />
            <InfoItem
              label="Jenis Kelamin"
              value={karateka.gender === "MALE" ? "Laki-laki" : "Perempuan"}
            />
            <InfoItem
              label="Tempat, Tanggal Lahir"
              value={
                karateka.birthPlace && karateka.birthDate
                  ? `${karateka.birthPlace}, ${new Date(
                      karateka.birthDate,
                    ).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}`
                  : "-"
              }
            />
            <InfoItem
              label="Umur"
              value={
                karateka.birthDate
                  ? `${calculateAge(karateka.birthDate)} Tahun`
                  : "-"
              }
            />
            <InfoItem label="Pekerjaan" value={karateka.occupation || "-"} />
            <InfoItem
              label="Nama Orang Tua / Wali"
              value={karateka.parentName || "-"}
            />
            <InfoItem
              label="No. Handphone"
              value={karateka.numberPhone || "-"}
            />
            <InfoItem label="Alamat Lengkap" value={karateka.address || "-"} />
          </div>
        </div>

        {/* Akun */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-gray-100 text-gray-900">
            <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600">
              <Phone size={20} />
            </div>
            <h2 className="text-base font-bold">Akun</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <InfoItem label="Username" value={karateka.user?.username || "-"} />
            <InfoItem label="Email" value={karateka.user?.email || "-"} />
          </div>
        </div>
      </div>
    </div>
  );
}
