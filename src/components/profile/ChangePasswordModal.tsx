import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Eye, EyeOff } from "lucide-react";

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

  if (!open) return null;

  const handleChange =
    (field: keyof typeof initialFormState) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: "" }));
      }
    };

  const handleClose = () => {
    setFormData(initialFormState);
    setErrors(initialFormState);
    onClose();
  };

  const validateForm = (): boolean => {
    const newErrors = { ...initialFormState };
    let isValid = true;

    if (!formData.oldPassword.trim()) {
      newErrors.oldPassword = "Password lama wajib diisi";
      isValid = false;
    }
    if (!formData.newPassword.trim()) {
      newErrors.newPassword = "Password baru wajib diisi";
      isValid = false;
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = "Password minimal 8 karakter";
      isValid = false;
    }
    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Konfirmasi password wajib diisi";
      isValid = false;
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Konfirmasi password tidak sesuai";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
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
        description: response.message || "Password Anda berhasil diperbarui.",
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
    <div className="fixed inset-0 z-50 bg-black/50  flex items-center justify-center p-4 transition-all duration-300">
      {/* Modal Card */}
      <div className="w-full max-w-md bg-white rounded-2xl border border-gray-100 shadow-2xl p-6 transform transition-all scale-100 animate-in fade-in zoom-in-95 duration-200">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">
            Ubah Password
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Demi keamanan akun Anda, jangan bagikan password kepada siapa pun.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-2 block">
              Password Lama
            </label>

            <div className="relative">
              <Input
                type={showOldPassword ? "text" : "password"}
                placeholder="Password lama"
                className="pr-12"
                value={formData.oldPassword}
                error={errors.oldPassword}
                onChange={handleChange("oldPassword")}
              />

              <button
                type="button"
                onClick={() => setShowOldPassword(!showOldPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
              >
                {showOldPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 mb-2 block">
              Password Baru
            </label>

            <div className="relative">
              <Input
                type={showNewPassword ? "text" : "password"}
                placeholder="Minimal 8 karakter"
                value={formData.newPassword}
                error={errors.newPassword}
                onChange={handleChange("newPassword")}
              />

              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 transition"
              >
                {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 mb-2 block">
              Password Lama
            </label>

            <div className="relative">
              <Input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Ulangi password baru"
                value={formData.confirmPassword}
                error={errors.confirmPassword}
                onChange={handleChange("confirmPassword")}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 transition"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-8">
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={loading}
            className="text-gray-500 hover:text-gray-700 font-medium"
          >
            Batal
          </Button>

          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="px-5 font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Menyimpan...</span>
              </div>
            ) : (
              "Simpan"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
