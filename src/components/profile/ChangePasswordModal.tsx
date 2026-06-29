import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: {
    oldPassword: string;
    newPassword: string;
  }) => Promise<{ message: string }>;
}

const initialFormState = {
  oldPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export default function ChangePasswordModal({
  open,
  onClose,
  onSubmit,
}: Props) {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState(initialFormState);
  const [loading, setLoading] = useState(false);

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (!open) return;

    setFormData(initialFormState);
    setErrors(initialFormState);

    setShowOldPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
  }, [open]);

  if (!open) return null;

  const handleChange =
    (field: keyof typeof initialFormState) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));

      if (errors[field]) {
        setErrors((prev) => ({
          ...prev,
          [field]: "",
        }));
      }
    };

  const handleClose = () => {
    setFormData(initialFormState);
    setErrors(initialFormState);

    setShowOldPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);

    onClose();
  };

  const validateForm = () => {
    const newErrors = { ...initialFormState };
    let valid = true;

    if (!formData.oldPassword.trim()) {
      newErrors.oldPassword = "Password lama wajib diisi";
      valid = false;
    }

    if (!formData.newPassword.trim()) {
      newErrors.newPassword = "Password baru wajib diisi";
      valid = false;
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = "Password minimal 8 karakter";
      valid = false;
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Konfirmasi password wajib diisi";
      valid = false;
    } else if (formData.confirmPassword !== formData.newPassword) {
      newErrors.confirmPassword = "Konfirmasi password tidak sesuai";
      valid = false;
    }

    setErrors(newErrors);

    return valid;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);

      const response = await onSubmit({
        oldPassword: formData.oldPassword,
        newPassword: formData.newPassword,
      });

      toast.success("Berhasil", {
        description: response.message || "Password berhasil diperbarui.",
      });

      handleClose();
    } catch (error: any) {
      setErrors((prev) => ({
        ...prev,
        oldPassword: error.response?.data?.message || "Password lama salah",
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">Ubah Password</h2>

          <p className="mt-1 text-sm text-gray-500">
            Demi keamanan akun Anda, jangan bagikan password kepada siapa pun.
          </p>
        </div>

        <div className="space-y-4">
          <Input
            label="Password Lama"
            type={showOldPassword ? "text" : "password"}
            placeholder="Masukkan password lama"
            value={formData.oldPassword}
            error={errors.oldPassword}
            leftIcon={<Lock size={18} />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowOldPassword((prev) => !prev)}
                className="text-gray-400 hover:text-gray-600"
              >
                {showOldPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
            onChange={handleChange("oldPassword")}
            required
          />

          <Input
            label="Password Baru"
            type={showNewPassword ? "text" : "password"}
            placeholder="Minimal 8 karakter"
            value={formData.newPassword}
            error={errors.newPassword}
            leftIcon={<Lock size={18} />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowNewPassword((prev) => !prev)}
                className="text-gray-400 hover:text-gray-600"
              >
                {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
            onChange={handleChange("newPassword")}
            required
            minLength={8}
          />

          <Input
            label="Konfirmasi Password"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Ulangi password baru"
            value={formData.confirmPassword}
            error={errors.confirmPassword}
            leftIcon={<Lock size={18} />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
            onChange={handleChange("confirmPassword")}
            required
            minLength={8}
          />
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <Button variant="outline" onClick={handleClose} disabled={loading}>
            Batal
          </Button>

          <Button onClick={handleSubmit} isLoading={loading}>
            Simpan
          </Button>
        </div>
      </div>
    </div>
  );
}
