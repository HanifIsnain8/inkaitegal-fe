import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: {
    password: string;
    newEmail: string;
  }) => Promise<{ message: string }>;
}

const initialFormState = {
  password: "",
  newEmail: "",
};

export default function ChangeEmailModal({ open, onClose, onSubmit }: Props) {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState(initialFormState);
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!open) return;

    setFormData(initialFormState);
    setErrors(initialFormState);
    setShowPassword(false);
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
    setShowPassword(false);
    onClose();
  };

  const validateForm = () => {
    const newErrors = { ...initialFormState };
    let valid = true;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validasi Email
    if (!formData.newEmail.trim()) {
      newErrors.newEmail = "Email baru wajib diisi";
      valid = false;
    } else if (!emailRegex.test(formData.newEmail)) {
      newErrors.newEmail = "Format email tidak valid";
      valid = false;
    }

    // Validasi Password (Termasuk minimal panjang, misal 8 karakter)
    if (!formData.password.trim()) {
      newErrors.password = "Password wajib diisi untuk verifikasi";
      valid = false;
    } else if (formData.password.length < 8) {
      newErrors.password = "Password minimal 8 karakter";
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
        password: formData.password,
        newEmail: formData.newEmail,
      });

      toast.success("Berhasil", {
        description:
          response.message ||
          "Link konfirmasi telah dikirim ke alamat email baru Anda.",
      });

      handleClose();
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || error.response?.data?.detail;

      if (
        errorMessage?.toLowerCase().includes("sandi") ||
        errorMessage?.toLowerCase().includes("password")
      ) {
        setErrors((prev) => ({
          ...prev,
          password: errorMessage,
        }));
      } else if (errorMessage?.toLowerCase().includes("email")) {
        setErrors((prev) => ({
          ...prev,
          newEmail: errorMessage,
        }));
      } else {
        toast.error("Gagal", {
          description: errorMessage || "Terjadi kesalahan saat mengubah email.",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">Ubah Email</h2>

          <p className="mt-1 text-sm text-gray-500">
            Link konfirmasi akan dikirimkan ke alamat email baru Anda.
          </p>
        </div>

        <div className="space-y-4">
          <Input
            label="Email Baru"
            type="email"
            placeholder="Masukkan email baru Anda"
            value={formData.newEmail}
            error={errors.newEmail}
            leftIcon={<Mail size={18} />}
            onChange={handleChange("newEmail")}
            required
          />

          <Input
            label="Konfirmasi Password"
            type={showPassword ? "text" : "password"}
            placeholder="Masukkan password saat ini"
            value={formData.password}
            error={errors.password}
            leftIcon={<Lock size={18} />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
            onChange={handleChange("password")}
            required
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
