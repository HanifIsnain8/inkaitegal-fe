import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";

// Import tipe Belt jika ditaruh di file types terpisah, misal:
// import { Belt } from "@/types/karateka";

// Urutan sabuk Kyu dari yang terendah ke tertinggi
const KYU_BELT_ORDER: string[] = [
  "WHITE",
  "YELLOW_KYU_8",
  "YELLOW_KYU_7",
  "GREEN_KYU_6",
  "BLUE_KYU_5",
  "BLUE_KYU_4",
  "BROWN_KYU_3",
  "BROWN_KYU_2",
  "BROWN_KYU_1",
];

// Helper untuk mempercantik tampilan Enum di UI
const getBeltLabel = (belt: string): string => {
  switch (belt) {
    case "WHITE":
      return "Putih";
    case "YELLOW_KYU_8":
      return "Kuning (Kyu 8)";
    case "YELLOW_KYU_7":
      return "Kuning (Kyu 7)";
    case "GREEN_KYU_6":
      return "Hijau (Kyu 6)";
    case "BLUE_KYU_5":
      return "Biru (Kyu 5)";
    case "BLUE_KYU_4":
      return "Biru (Kyu 4)";
    case "BROWN_KYU_3":
      return "Cokelat (Kyu 3)";
    case "BROWN_KYU_2":
      return "Cokelat (Kyu 2)";
    case "BROWN_KYU_1":
      return "Cokelat (Kyu 1)";
    default:
      return belt.replace("_", " ");
  }
};

interface AssessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (status: "PASSED" | "FAILED", targetBelt?: string) => Promise<void>;
  participantName: string;
  currentBelt: string; // Tipe aslinya adalah Belt
}

export default function AssessModal({
  isOpen,
  onClose,
  onSubmit,
  participantName,
  currentBelt,
}: AssessModalProps) {
  const [status, setStatus] = useState<"PASSED" | "FAILED">("PASSED");
  const [targetBelt, setTargetBelt] = useState("");
  const [loading, setLoading] = useState(false);

  // Saring opsi sabuk agar hanya menampilkan sabuk yang setingkat/lebih tinggi dari sabuk saat ini
  const availableTargetBelts = useEffect(() => {
    if (isOpen) {
      setStatus("PASSED");

      // Cari indeks sabuk saat ini di urutan Kyu
      const currentIndex = KYU_BELT_ORDER.indexOf(currentBelt);

      // Jika sabuk saat ini ada di list kyu, tawarkan sabuk kyu yang tingkatannya di atasnya saja
      if (currentIndex !== -1) {
        const nextBelts = KYU_BELT_ORDER.slice(currentIndex + 1);
        // Default target langsung set ke sabuk setingkat di atasnya biar admin gak ribet milih
        if (nextBelts.length > 0) {
          setTargetBelt(nextBelts[0]);
        } else {
          setTargetBelt("");
        }
      } else {
        setTargetBelt("");
      }
    }
  }, [isOpen, currentBelt]);

  // List sabuk yang boleh dipilih oleh Admin
  const filteredBelts = KYU_BELT_ORDER.filter((_, idx) => {
    const currentIndex = KYU_BELT_ORDER.indexOf(currentBelt);
    return idx > currentIndex; // Hanya kyu yang lebih tinggi
  });

  if (!isOpen) return null;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(status, status === "PASSED" ? targetBelt : undefined);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-xl border border-gray-100">
        <h3 className="text-xl font-bold text-slate-900 mb-2">
          Penilaian Ujian Kyu
        </h3>

        <p className="text-sm text-gray-500 mb-4">
          Berikan penilaian untuk{" "}
          <strong className="text-slate-800">{participantName}</strong>
          <br />
          Sabuk Saat Ini:{" "}
          <span className="font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md text-xs">
            {getBeltLabel(currentBelt)}
          </span>
        </p>

        <form onSubmit={handleFormSubmit} className="space-y-4">
          {/* Input Status */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Hasil Ujian
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStatus("PASSED")}
                className={`py-3 rounded-2xl border font-bold text-sm transition-all ${
                  status === "PASSED"
                    ? "bg-green-50 border-green-500 text-green-700 ring-4 ring-green-100"
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                LULUS (PASSED)
              </button>
              <button
                type="button"
                onClick={() => setStatus("FAILED")}
                className={`py-3 rounded-2xl border font-bold text-sm transition-all ${
                  status === "FAILED"
                    ? "bg-red-50 border-red-500 text-red-700 ring-4 ring-red-100"
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                TIDAK LULUS (FAILED)
              </button>
            </div>
          </div>

          {/* Input Sabuk Baru (Hanya muncul jika Lulus) */}
          {status === "PASSED" && (
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Target Sabuk Baru <span className="text-red-500">*</span>
              </label>

              {filteredBelts.length === 0 ? (
                <div className="p-3 bg-amber-50 text-amber-800 border border-amber-200 text-xs rounded-xl font-medium">
                  Peserta sudah berada di tingkatan tertinggi Kyu (BROWN_KYU_1).
                  Tidak ada kenaikan kyu lebih lanjut untuk ujian kyu ini.
                </div>
              ) : (
                <select
                  required
                  value={targetBelt}
                  onChange={(e) => setTargetBelt(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-gray-50/50"
                >
                  {filteredBelts.map((belt) => (
                    <option key={belt} value={belt}>
                      {getBeltLabel(belt)}
                    </option>
                  ))}
                </select>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 justify-end pt-4 border-t border-gray-100">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
              className="rounded-xl"
            >
              Batal
            </Button>
            <Button
              type="submit"
              isLoading={loading}
              className="rounded-xl"
              disabled={
                status === "PASSED" && filteredBelts.length === 0 && !targetBelt
              }
            >
              Simpan Nilai
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
