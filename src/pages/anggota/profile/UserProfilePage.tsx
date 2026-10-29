import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  changePassword,
  getProfile,
  updateProfile,
} from "@/services/userService";
import { getKaratekaById, updateKarateka } from "@/services/karatekaService";
import type { User } from "@/types/user";
import type { Karateka } from "@/types/karateka";
import ChangePasswordModal from "@/components/profile/ChangePasswordModal";
import EditProfileModal from "@/components/profile/EditProfileModal";
import EditPersonalInfoModal from "@/components/profile/EditPersonalInfoModal";
import { toast } from "sonner";
import { Pencil, User as UserIcon, Phone, Loader2, Camera } from "lucide-react";
import InfoItem from "@/components/ui/InfoItem";
import BeltBadge from "@/components/ui/BeltBadge";
import Badge from "@/components/ui/Badge";
import { calculateAge } from "@/utils/date";
import { ChangeEmail } from "@/services/authService";
import ChangeEmailModal from "@/components/profile/ChangeEmailModal";
import ChangePhotoModal from "@/components/profile/ChangePhotoModal";

export default function UserProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [karateka, setKarateka] = useState<Karateka | null>(null);
  const [loading, setLoading] = useState(true);

  // State Modals
  const [openChangePassword, setOpenChangePassword] = useState(false);
  const [openEditProfile, setOpenEditProfile] = useState(false);
  const [openEditPersonalInfo, setOpenEditPersonalInfo] = useState(false);
  const [openChangeEmail, setOpenChangeEmail] = useState(false);
  const [openChangePhoto, setOpenChangePhoto] = useState(false);

  const fetchProfileData = async () => {
    try {
      const profileResponse = await getProfile();
      const profile = profileResponse.data;
      setUser(profile);

      if (profile.karateka?.karatekaId) {
        const karatekaData = await getKaratekaById(profile.karateka.karatekaId);
        setKarateka(karatekaData);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChangeEmail = async (data: {
    password: string;
    newEmail: string;
  }) => {
    const response = await ChangeEmail(data);
    await fetchProfileData();
    return response;
  };

  const handleUpdatePhoto = async (file: File) => {
    if (!karateka?.karatekaId) return;

    await updateKarateka(karateka.karatekaId, {
      photo: file,
    });

    await fetchProfileData(); // Refresh data profil setelah update
  };

  useEffect(() => {
    fetchProfileData();
  }, []);

  const handleUpdateProfile = async (data: {
    username: string;
    email: string;
  }) => {
    if (!user) return;

    try {
      const payload: { username?: string; email?: string } = {};

      if (data.username !== user.username) payload.username = data.username;
      if (data.email !== user.email) payload.email = data.email;

      if (Object.keys(payload).length === 0) {
        toast.info("Tidak ada perubahan akun");
        return;
      }

      await updateProfile(payload);
      const profileResponse = await getProfile();
      setUser(profileResponse.data);
      setOpenEditProfile(false);
      toast.success("Akun berhasil diperbarui");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Gagal memperbarui akun");
    }
  };

  // Handler Update Informasi Pribadi Karateka
  const handleUpdatePersonalInfo = async (payload: Record<string, any>) => {
    if (!karateka?.karatekaId) return;

    if (Object.keys(payload).length === 0) {
      toast.info("Tidak ada perubahan informasi pribadi");
      return;
    }

    try {
      await updateKarateka(karateka.karatekaId, payload);
      await fetchProfileData();
      toast.success("Informasi pribadi berhasil diperbarui");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Gagal memperbarui informasi pribadi",
      );
    }
  };

  const handleChangePassword = async (data: {
    oldPassword: string;
    newPassword: string;
  }) => {
    return await changePassword(data);
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .filter(Boolean)
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400 gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        <span className="text-sm font-medium">Memuat profil...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center font-medium text-gray-500 shadow-sm">
        Gagal memuat profil.
      </div>
    );
  }

  const isCoach = user.role === "COACH";
  const isActive = karateka?.status === "ACTIVE";

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Card Kiri: Photo & Status Utama */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex flex-col items-center text-center">
              <div className="relative w-28 h-28 group">
                <div className="w-full h-full rounded-2xl ring-4 ring-blue-50 border border-gray-200 overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-md">
                  {karateka?.photoUrl ? (
                    <img
                      src={karateka.photoUrl}
                      alt={karateka.name || user.username}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-white text-2xl font-bold tracking-wider">
                      {getInitials(karateka?.name || user.username)}
                    </span>
                  )}
                </div>

                {/* Tombol Kamera Overlay */}
                <button
                  type="button"
                  onClick={() => setOpenChangePhoto(true)}
                  className="absolute -bottom-2 -right-2 p-2 bg-white text-gray-700 hover:text-blue-600 rounded-xl shadow-md border border-gray-100 transition-all hover:scale-105 active:scale-95"
                  title="Ubah Foto Profil"
                >
                  <Camera size={16} />
                </button>
              </div>

              <div className="flex items-center gap-1.5 mt-4">
                <h2 className="text-xl font-bold text-gray-900 leading-snug">
                  {karateka?.name || user.username}
                </h2>
              </div>

              <p className="text-xs font-medium text-gray-400 mt-0.5">
                {karateka?.dojo?.dojoName || "Dojo Tidak Terdaftar"}
              </p>

              <div className="mt-5 w-full">
                <Button
                  onClick={() => setOpenChangePassword(true)}
                  className="w-full flex items-center justify-center gap-2"
                >
                  Ubah Password
                </Button>
              </div>
            </div>

            {karateka && (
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
                  <span className="text-gray-500 font-medium">
                    Afiliasi Dojo
                  </span>
                  <span className="font-semibold text-gray-800 text-right">
                    {karateka.dojo?.dojoName || "-"}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 font-medium">
                    Bergabung Inkai
                  </span>
                  <span className="font-semibold text-gray-800 text-right">
                    {karateka.joinedAt
                      ? new Date(karateka.joinedAt).toLocaleDateString(
                          "id-ID",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          },
                        )
                      : "-"}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Column Kanan: Informasi Detail */}
        <div className="lg:col-span-2 space-y-6">
          {/* Informasi Pribadi */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-gray-100">
              <div className="flex items-center gap-2.5 text-gray-900">
                <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
                  <UserIcon size={20} />
                </div>
                <h2 className="text-base font-bold">Informasi Pribadi</h2>
              </div>

              {/* Tombol Edit Informasi Pribadi */}
              {karateka && (
                <button
                  type="button"
                  onClick={() => setOpenEditPersonalInfo(true)}
                  className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition flex items-center gap-1 text-xs font-semibold"
                  title="Edit Informasi Pribadi"
                >
                  <Pencil size={15} />
                  <span>Edit</span>
                </button>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <InfoItem label="NIK" value={karateka?.nik || "-"} />
              <InfoItem
                label="Jenis Kelamin"
                value={
                  karateka?.gender === "MALE"
                    ? "Laki-laki"
                    : karateka?.gender === "FEMALE"
                      ? "Perempuan"
                      : "-"
                }
              />
              <InfoItem
                label="Tempat, Tanggal Lahir"
                value={
                  karateka?.birthPlace && karateka?.birthDate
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
                  karateka?.birthDate
                    ? `${calculateAge(karateka.birthDate)} Tahun`
                    : "-"
                }
              />
              <InfoItem label="Pekerjaan" value={karateka?.occupation || "-"} />
              <InfoItem
                label="Nama Orang Tua / Wali"
                value={karateka?.parentName || "-"}
              />
              <InfoItem
                label="No. Handphone"
                value={karateka?.numberPhone || "-"}
              />
              <InfoItem
                label="Alamat Lengkap"
                value={karateka?.address || "-"}
              />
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
              <InfoItem
                label="Username"
                value={
                  <div className="flex items-center gap-2">
                    <span>{user.username || "-"}</span>
                    <button
                      type="button"
                      onClick={() => setOpenEditProfile(true)}
                      className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      title="Edit Username & Email"
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                }
              />

              <InfoItem
                label="Email"
                value={
                  <div className="flex items-center gap-2">
                    <span>{user.email || "-"}</span>
                    <button
                      type="button"
                      onClick={() => setOpenChangeEmail(true)}
                      className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      title="Ubah Email"
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ChangePasswordModal
        open={openChangePassword}
        onClose={() => setOpenChangePassword(false)}
        onSubmit={handleChangePassword}
      />

      <ChangeEmailModal
        open={openChangeEmail}
        onClose={() => setOpenChangeEmail(false)}
        onSubmit={handleChangeEmail}
      />

      <EditProfileModal
        open={openEditProfile}
        profile={{
          username: user.username,
          email: user.email,
        }}
        onClose={() => setOpenEditProfile(false)}
        onSubmit={handleUpdateProfile}
      />
      
      <ChangePhotoModal
        open={openChangePhoto}
        currentPhotoUrl={karateka?.photoUrl}
        onClose={() => setOpenChangePhoto(false)}
        onSubmit={handleUpdatePhoto}
      />

      <EditPersonalInfoModal
        open={openEditPersonalInfo}
        karateka={karateka}
        onClose={() => setOpenEditPersonalInfo(false)}
        onSubmit={handleUpdatePersonalInfo}
      />
    </div>
  );
}
