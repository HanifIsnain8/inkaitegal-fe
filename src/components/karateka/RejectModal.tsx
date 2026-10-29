import { useState } from "react";
import { AlertTriangle, } from "lucide-react";
import { Button } from "@/components/ui/Button"; 

interface RejectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => Promise<void>;
  applicantName: string;
}

export default function RejectModal({
  isOpen,
  onClose,
  onConfirm,
  applicantName,
}: RejectModalProps) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    if (!reason.trim()) {
      setError("Alasan penolakan wajib diisi");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await onConfirm(reason);
      setReason("");
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (loading) return;
    setReason("");
    setError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/40 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-gray-100 space-y-4">
        <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
          <AlertTriangle size={26} />
        </div>

        <div className="text-center space-y-1">
          <h3 className="text-lg font-bold text-gray-900">Tolak Pendaftaran</h3>
          <p className="text-sm text-gray-500">
            Berikan catatan alasan penolakan untuk{" "}
            <span className="font-semibold text-gray-800">{applicantName}</span>
            .
          </p>
        </div>

        <div className="space-y-1 text-left">
          <label className="text-xs font-semibold text-gray-700">
            Alasan Penolakan <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={3}
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              if (error) setError("");
            }}
            placeholder="Contoh: Dokumen Akta Kelahiran buram / NIK tidak valid"
            className={`w-full text-sm p-3 rounded-lg border focus:outline-none focus:ring-2 transition ${
              error
                ? "border-red-400 focus:ring-red-200"
                : "border-gray-200 focus:ring-red-500/20 focus:border-red-500"
            }`}
          />
          {error && <p className="text-xs text-red-500">{error}</p>}
        </div>

        <div className="flex gap-3 pt-2">
          <Button
            variant="secondary"
            className="flex-1"
            onClick={handleClose}
            disabled={loading}
          >
            Batal
          </Button>
          <Button
            variant="danger"
            className="flex-1 gap-2"
            onClick={handleConfirm}
            disabled={loading}
          >
            {loading ? "Memproses..." : "Tolak Pendaftaran"}
          </Button>
        </div>
      </div>
    </div>
  );
}
