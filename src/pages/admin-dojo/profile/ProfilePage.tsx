import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { getDojoById, updateDojo } from "@/services/dojoService";
import {
  changePassword,
  getProfile,
  updateProfile,
} from "@/services/userService";
import type { Dojo, updateDojoPayload } from "@/types/dojo";
import type { UpdateProfilePayload, User } from "@/types/user";
import EditDojoModal from "@/components/profile/EditDojoModal";
import ChangePasswordModal from "@/components/profile/ChangePasswordModal";
import { toast } from "sonner";
import EditProfileModal from "@/components/profile/EditProfileModal";
import InfoItem from "@/components/ui/InfoItem";

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [dojo, setDojo] = useState<Dojo | null>(null);
  const [loading, setLoading] = useState(true);
  const [openChangePassword, setOpenChangePassword] = useState(false);
  const [openEditProfile, setOpenEditProfile] = useState(false);
  const [openEditDojo, setOpenEditDojo] = useState(false);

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

  const handleUpdateProfile = async (data: {
    name: string;
    username: string;
    email: string;
  }) => {
    if (!user) return;

    try {
      const payload: UpdateProfilePayload = {};

      if (data.name !== user.name) {
        payload.name = data.name;
      }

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

  const handleUpdateDojo = async (payload: updateDojoPayload) => {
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
      <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center">
        Memuat profil...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center">
        Gagal memuat profil.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-gray-950">Profil</h1>

        <p className="text-gray-500 mt-1">Informasi akun dan keamanan.</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-3xl border border-gray-100 p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold">
              {user.name
                .split(" ")
                .map((item) => item[0])
                .join("")
                .substring(0, 2)
                .toUpperCase()}
            </div>

            <div>
              <h2 className="text-2xl font-black">{user.name}</h2>

              <p className="text-gray-500">@{user.username}</p>
            </div>
          </div>

          <Button onClick={() => setOpenChangePassword(true)}>
            Ubah Password
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Informasi Akun */}
        <div className="bg-white rounded-3xl border border-gray-100 p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold">Informasi Akun</h2>

            <Button variant="edit" onClick={() => setOpenEditProfile(true)}>
              Edit
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <InfoItem label="Nama Akun" value={user.name} />

            <InfoItem label="Username" value={user.username} />

            <InfoItem label="Email Akun" value={user.email} />

            <InfoItem
              label="Role"
              value={
                user.role === "admin-pengcab" ? "Admin Pengcab" : "Admin Dojo"
              }
            />
          </div>
        </div>

        {/* Informasi Dojo */}
        {dojo && (
          <div className="bg-white rounded-3xl border border-gray-100 p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Informasi Dojo</h2>

              <Button variant="edit" onClick={() => setOpenEditDojo(true)}>
                Edit
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <InfoItem label="Nama Dojo" value={dojo.dojoName} />

              <InfoItem label="Nomor Telepon" value={dojo.numberPhone || "-"} />

              <InfoItem label="Lokasi" value={dojo.location || "-"} />

              <InfoItem
                label="Jadwal Latihan"
                value={dojo.trainingInfo || "-"}
              />

              <InfoItem label="Deskripsi" value={dojo.description || "-"} />
            </div>
          </div>
        )}
      </div>

      <ChangePasswordModal
        open={openChangePassword}
        onClose={() => setOpenChangePassword(false)}
        onSubmit={handleChangePassword}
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
          name: user.name,
          username: user.username,
          email: user.email,
        }}
        onClose={() => setOpenEditProfile(false)}
        onSubmit={handleUpdateProfile}
      />
    </div>
  );
}
