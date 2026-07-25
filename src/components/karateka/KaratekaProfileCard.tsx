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

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Dojo & Status Card */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-blue-600 flex items-center justify-center">
            {karateka.photoUrl ? (
              <img
                src={karateka.photoUrl}
                alt={karateka.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-white text-3xl font-bold">
                {getInitials(karateka.name)}
              </span>
            )}
          </div>

          <h1 className="text-2xl font-extrabold text-gray-900 mt-4">
            {karateka.name}
          </h1>

          <div className="flex flex-wrap justify-center gap-2 mt-3">
            <BeltBadge belt={karateka.belt} />
            <Badge variant={karateka.role === "COACH" ? "info" : "success"}>
              {karateka.role === "COACH" ? "Pelatih" : "Anggota"}
            </Badge>
            <Badge
              variant={karateka.status === "ACTIVE" ? "success" : "danger"}
            >
              {karateka.status === "ACTIVE" ? "Aktif" : "Nonaktif"}
            </Badge>
          </div>

          {!readOnly && (
            <div className="flex gap-2 mt-5">
              <Button variant="edit" onClick={onEdit}>
                Edit
              </Button>
              <Button
                variant={karateka.status === "ACTIVE" ? "danger" : "success"}
                onClick={onToggleStatus}
              >
                {karateka.status === "ACTIVE" ? "Nonaktifkan" : "Aktifkan"}
              </Button>
            </div>
          )}
        </div>

        <div className="border-t border-gray-100 mt-6 pt-6 space-y-6">
          <InfoItem label="No MSH" value={karateka.mshNumber || "-"} />
          <InfoItem label="Afiliasi Dojo" value={karateka.dojo.dojoName} />
          <InfoItem
            label="Tanggal Bergabung"
            value={new Date(karateka.joinedAt).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          />
        </div>
      </div>

      {/* Detail Information Cards */}
      <div className="md:col-span-2 space-y-6">
        {/* Information */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6 text-gray-900">
            <User size={28} className="text-gray-400" />
            <h2 className="text-lg font-bold">Informasi Pribadi</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {/* Menampilkan NIK dengan format penuh */}
            <InfoItem label="NIK" value={karateka.nik || "-"} />

            <InfoItem
              label="Jenis Kelamin"
              value={karateka.gender === "MALE" ? "Laki-laki" : "Perempuan"}
            />

            <InfoItem
              label="Tempat, Tanggal Lahir"
              value={`${karateka.birthPlace}, ${new Date(
                karateka.birthDate,
              ).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}`}
            />

            <InfoItem
              label="Umur"
              value={`${calculateAge(karateka.birthDate)} Tahun`}
            />

            <div className="sm:col-span-2">
              <InfoItem label="Alamat" value={karateka.address} />
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6 text-gray-900">
            <Phone size={28} className="text-gray-400" />
            <h2 className="text-lg font-bold">Kontak & Keluarga</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            <InfoItem
              label="No. Handphone"
              value={karateka.numberPhone || "-"}
            />
            <InfoItem
              label="Nama Orang Tua / Wali"
              value={karateka.parentName || "-"}
            />
            <div className="sm:col-span-2">
              <InfoItem
                label="No. HP Orang Tua / Wali"
                value={karateka.parentPhone || "-"}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
