import { useEffect, useState } from "react";
import { User, AtSign, Mail } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface Props {
  open: boolean;
  profile: {
    name: string;
    username: string;
    email: string;
  } | null;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    username: string;
    email: string;
  }) => Promise<void>;
}

const initialForm = {
  name: "",
  username: "",
  email: "",
};

export default function EditProfileModal({
  open,
  profile,
  onClose,
  onSubmit,
}: Props) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || "",
        username: profile.username || "",
        email: profile.email || "",
      });
    } else {
      setForm(initialForm);
    }
  }, [profile, open]);

  if (!open) return null;

  const handleSubmit = async () => {
    try {
      setLoading(true);

      await onSubmit(form);

      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">Edit Profil</h2>

          <p className="text-sm text-gray-500 mt-1">
            Perbarui informasi akun Anda.
          </p>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await handleSubmit();
          }}
        >
          {/* Form */}
          <div className="space-y-4">
            {/* Nama */}
            <div className="relative">
              <User
                size={18}
                className="absolute left-4 top-[38px] text-gray-400"
              />

              <Input
                label="Nama"
                required
                value={form.name}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    name: e.target.value,
                  }))
                }
                className="pl-11"
                minLength={3}
                maxLength={50}
              />
            </div>

            {/* Username */}
            <div className="relative">
              <AtSign
                size={18}
                className="absolute left-4 top-[38px] text-gray-400"
              />

              <Input
                label="Username"
                required
                value={form.username}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    username: e.target.value,
                  }))
                }
                className="pl-11"
                minLength={8}
                maxLength={30}
              />
            </div>

            {/* Email */}
            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-[38px] text-gray-400"
              />

              <Input
                label="Email"
                type="email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
                minLength={5}
                maxLength={50}
                className="pl-11"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-gray-100">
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
