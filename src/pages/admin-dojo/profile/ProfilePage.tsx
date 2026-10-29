import { useEffect, useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getDojoById, updateDojo } from "@/services/dojoService";
import {
  changePassword,
  getProfile,
  updateProfile,
} from "@/services/userService";
import type { Dojo, UpdateDojoPayload } from "@/types/dojo";
import type { UpdateProfilePayload, User } from "@/types/user";
import EditDojoModal from "@/components/profile/EditDojoModal";
import ChangePasswordModal from "@/components/profile/ChangePasswordModal";
import { toast } from "sonner";
import EditProfileModal from "@/components/profile/EditProfileModal";
import InfoItem from "@/components/ui/InfoItem";
import { ChangeEmail } from "@/services/authService";
import ChangeEmailModal from "@/components/profile/ChangeEmailModal";

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [dojo, setDojo] = useState<Dojo | null>(null);
  const [loading, setLoading] = useState(true);
  const [openChangePassword, setOpenChangePassword] = useState(false);
  const [openEditProfile, setOpenEditProfile] = useState(false);
  const [openEditDojo, setOpenEditDojo] = useState(false);
  const [openChangeEmail, setOpenChangeEmail] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileResponse = await getProfile();
        const profile = profileResponse.data;
        setUser(profile);

        if (profile.dojo?.dojoId) {
          const dojoResponse = await getDojoById(profile.dojo.dojoId);
          setDojo(dojoResponse);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChangePassword = async (data: {
    oldPassword: string;
    newPassword: string;
  }) => {
    return await changePassword(data);
  };

  const handleChangeEmail = async (data: {
    password: string;
    newEmail: string;
  }) => {
    return await ChangeEmail(data);
  };

  const handleUpdateProfile = async (data: {
    username: string;
    email: string;
  }) => {
    if (!user) return;

    try {
      const payload: UpdateProfilePayload = {};

      if (data.username !== user.username) {
        payload.username = data.username;
      }

      if (data.email !== user.email) {
        payload.email = data.email;
      }

      if (Object.keys(payload).length === 0) {
        toast.info("Tidak ada perubahan data");
        return;
      }

      await updateProfile(payload);
      const profileResponse = await getProfile();

      setUser(profileResponse.data);
      setOpenEditProfile(false);
      toast.success("Profil berhasil diperbarui");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Gagal memperbarui profil");
    }
  };

  const handleUpdateDojo = async (payload: UpdateDojoPayload) => {
    if (!dojo) return;
    if (Object.keys(payload).length === 0) {
      toast.info("Tidak ada perubahan data");
      setOpenEditDojo(false);
      return;
    }

    try {
      await updateDojo(dojo.dojoId, payload);
      const updatedDojo = await getDojoById(dojo.dojoId);
      setDojo(updatedDojo);

      setOpenEditDojo(false);
      toast.success("Profil dojo berhasil diubah");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Gagal memperbarui dojo");
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center text-gray-500 font-medium">
        Memuat profil...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center text-gray-500 font-medium">
        Gagal memuat profil.
      </div>
    );
  }

  const roleLabel =
    user.role === "ADMIN_PENGCAB"
      ? "Admin Pengcab"
      : user.role === "ADMIN_DOJO"
        ? "Admin Dojo"
        : user.role === "COACH"
          ? "Pelatih"
          : user.role === "MEMBER"
            ? "Anggota"
            : "-";

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Profile Card & Info Akun */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {/* Avatar */}
            <div className="w-20 h-20 shrink-0 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl font-bold shadow-md shadow-blue-500/20">
              {user.username
                .split(" ")
                .filter(Boolean)
                .map((item) => item[0])
                .join("")
                .substring(0, 2)
                .toUpperCase()}
            </div>

            <div className="space-y-1">
              {/* Username + Edit Icon */}
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-black text-gray-900">
                  {user.username}
                </h2>
                <button
                  type="button"
                  onClick={() => setOpenEditProfile(true)}
                  className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Ubah Username"
                >
                  <Pencil size={18} />
                </button>
              </div>

              {/* Email */}
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-gray-500">
                  {user.email}
                </p>
                <button
                  type="button"
                  onClick={() => setOpenChangeEmail(true)}
                  className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Ubah Email"
                >
                  <Pencil size={15} />
                </button>
              </div>

              {/* Role Badge */}
              <div className="pt-1">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold bg-gray-100 text-gray-700">
                  {roleLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-3">
            <Button onClick={() => setOpenChangePassword(true)}>
              Ubah Password
            </Button>
          </div>
        </div>
      </div>

      {/* Informasi Dojo */}
      {dojo && (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Informasi Dojo</h2>
            <Button variant="edit" onClick={() => setOpenEditDojo(true)}>
              Edit
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <InfoItem label="Nama Dojo" value={dojo.dojoName} />
            <InfoItem label="Nomor Telepon" value={dojo.numberPhone || "-"} />
            <InfoItem label="Lokasi" value={dojo.address || "-"} />
            <InfoItem
              label="Jadwal Latihan"
              value={
                Array.isArray(dojo.trainingInfo) && dojo.trainingInfo.length > 0
                  ? dojo.trainingInfo.join(", ")
                  : "-"
              }
            />
            <InfoItem
              label="Pendaftaran Anggota"
              value={
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-medium ${
                    dojo.isRegistrationOpen
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {dojo.isRegistrationOpen ? "Dibuka" : "Ditutup"}
                </span>
              }
            />
            <InfoItem label="Deskripsi" value={dojo.description || "-"} />
          </div>
        </div>
      )}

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

      <EditDojoModal
        open={openEditDojo}
        dojo={dojo}
        onClose={() => setOpenEditDojo(false)}
        onSubmit={handleUpdateDojo}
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
    </div>
  );
}
