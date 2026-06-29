import { useEffect, useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface Props {
  open: boolean;
  username?: string;
  onClose: () => void;
  onSubmit: (newPassword: string) => Promise<void>;
}

export default function ResetUserPasswordModal({
  open,
  username,
  onClose,
  onSubmit,
}: Props) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (open) {
      setNewPassword("");
      setConfirmPassword("");
      setShowPassword(false);
      setShowConfirmPassword(false);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      return;
    }

    try {
      setLoading(true);

      await onSubmit(newPassword);

      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-gray-100 shadow-xl p-6">
        <h2 className="text-xl font-bold">Reset Password</h2>

        <p className="text-sm text-gray-500 mt-1 mb-6">
          Masukkan password baru untuk akun{" "}
          <span className="font-semibold">{username}</span>.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Password Baru"
            type={showPassword ? "text" : "password"}
            required
            minLength={8}
            value={newPassword}
            placeholder="Masukan password baru"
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
            error={
              newPassword && newPassword.length < 8
                ? "Password minimal 8 karakter"
                : undefined
            }
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <Input
            label="Konfirmasi Password"
            type={showConfirmPassword ? "text" : "password"}
            required
            minLength={8}
            value={confirmPassword}
            placeholder="Masukan konfirmasi password"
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
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={
              confirmPassword && confirmPassword !== newPassword
                ? "Konfirmasi password tidak sesuai"
                : undefined
            }
          />

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Batal
            </Button>

            <Button
              type="submit"
              isLoading={loading}
              disabled={newPassword !== confirmPassword}
            >
              Reset Password
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
