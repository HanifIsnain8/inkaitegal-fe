import { useState } from "react";
import { Button } from "@/components/ui/Button";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (reason: string) => Promise<void>;
}

export default function RejectExamDanModal({ open, onClose, onSubmit }: Props) {
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) return;

    try {
      setLoading(true);
      await onSubmit(reason);
      setReason("");
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          Tolak Pengajuan Ujian DAN
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          Berikan alasan penolakan agar karateka dapat memperbaiki data yang
          diajukan.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Contoh: Lampiran sertifikat tidak terbaca / tidak valid"
              className="w-full rounded-xl border border-gray-300 p-3 text-sm focus:border-red-500 focus:outline-none min-h-[100px]"
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Batal
            </Button>
            <Button type="submit" variant="danger" isLoading={loading}>
              Tolak Pengajuan
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
