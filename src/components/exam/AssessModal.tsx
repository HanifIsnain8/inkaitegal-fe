import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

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

// Map untuk mengekstrak angka Kyu default sebagai nilai
const BELT_KYU_TARGET_VALUE: Record<string, number> = {
  WHITE: 9,
  YELLOW_KYU_8: 8,
  YELLOW_KYU_7: 7,
  GREEN_KYU_6: 6,
  BLUE_KYU_5: 5,
  BLUE_KYU_4: 4,
  BROWN_KYU_3: 3,
  BROWN_KYU_2: 2,
  BROWN_KYU_1: 1,
};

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
      return belt ? belt.replace("_", " ") : "-";
  }
};

interface AssessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    status: "PASSED" | "FAILED";
    targetBelt?: string;
    kihonScore: number;
    kataScore: number;
    kumiteScore: number;
  }) => Promise<void>;
  participantName: string;
  currentBelt: string;
  // Prop opsional untuk membawa data lama saat Edit Nilai
  initialData?: {
    status?: "REGISTERED" | "PASSED" | "FAILED";
    targetBelt?: string | null;
    kihonScore?: number | null;
    kataScore?: number | null;
    kumiteScore?: number | null;
  };
}

export default function AssessModal({
  isOpen,
  onClose,
  onSubmit,
  participantName,
  currentBelt,
  initialData,
}: AssessModalProps) {
  const [status, setStatus] = useState<"PASSED" | "FAILED">("PASSED");
  const [targetBelt, setTargetBelt] = useState("");
  const [kihonScore, setKihonScore] = useState<number>(0);
  const [kataScore, setKataScore] = useState<number>(0);
  const [kumiteScore, setKumiteScore] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  // List sabuk yang boleh dipilih untuk kelulusan (Hanya kyu yang lebih tinggi dari sabuk asal)
  const filteredBelts = useMemo(() => {
    const currentIndex = KYU_BELT_ORDER.indexOf(currentBelt);
    if (currentIndex === -1) return KYU_BELT_ORDER.slice(1);
    return KYU_BELT_ORDER.filter((_, idx) => idx > currentIndex);
  }, [currentBelt]);

  // Set/Populasi nilai ketika Modal dibuka
  useEffect(() => {
    if (isOpen) {
      // 1. Tentukan Status: Jika initialData bernilai FAILED/PASSED gunakan data tersebut, default PASSED
      const initialStatus =
        initialData?.status === "FAILED" ? "FAILED" : "PASSED";
      setStatus(initialStatus);

      // 2. Tentukan Target Sabuk
      const defaultTarget = filteredBelts[0] || "";
      setTargetBelt(initialData?.targetBelt ?? defaultTarget);

      // 3. Tentukan Nilai: Utamakan initialData, fallback ke nilai Kyu sabuk asal
      const defaultScore = BELT_KYU_TARGET_VALUE[currentBelt] ?? 0;
      setKihonScore(initialData?.kihonScore ?? defaultScore);
      setKataScore(initialData?.kataScore ?? defaultScore);
      setKumiteScore(initialData?.kumiteScore ?? defaultScore);
    }
  }, [isOpen, filteredBelts, currentBelt, initialData]);

  if (!isOpen) return null;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit({
        status,
        targetBelt: status === "PASSED" ? targetBelt : undefined,
        kihonScore: Number(kihonScore),
        kataScore: Number(kataScore),
        kumiteScore: Number(kumiteScore),
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const isEditing = initialData?.status && initialData.status !== "REGISTERED";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-xl border border-gray-100">
        {/* Header Modal */}
        <h3 className="text-xl font-bold text-slate-900 mb-1">
          {isEditing ? "Edit Penilaian Kyu" : "Penilaian Ujian Kyu"}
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
          {/* Input Nilai Komponen */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-3">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Nilai Komponen
            </p>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Kihon
                </label>
                <Input
                  type="number"
                  min={1}
                  max={10}
                  required
                  value={kihonScore}
                  onChange={(e) => setKihonScore(Number(e.target.value))}
                  className="text-center font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Kata
                </label>
                <Input
                  type="number"
                  min={1}
                  max={10}
                  required
                  value={kataScore}
                  onChange={(e) => setKataScore(Number(e.target.value))}
                  className="text-center font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Kumite
                </label>
                <Input
                  type="number"
                  min={1}
                  max={10}
                  required
                  value={kumiteScore}
                  onChange={(e) => setKumiteScore(Number(e.target.value))}
                  className="text-center font-bold"
                />
              </div>
            </div>
          </div>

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

          {/* Target Sabuk Baru (Hanya Muncul Jika Status LULUS) */}
          {status === "PASSED" && (
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Target Sabuk Baru <span className="text-red-500">*</span>
              </label>

              {filteredBelts.length === 0 ? (
                <div className="p-3 bg-amber-50 text-amber-800 border border-amber-200 text-xs rounded-xl font-medium">
                  Peserta sudah berada di tingkatan tertinggi Kyu (BROWN_KYU_1).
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
              {isEditing ? "Perbarui Nilai" : "Simpan Nilai"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
