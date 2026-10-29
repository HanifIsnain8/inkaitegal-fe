import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { createExamDan, updateExamDan } from "@/services/examDanService";
import type {
  ExamDan,
  CreateExamDanPayload,
  UpdateExamDanPayload,
} from "@/types/examDan";
import type { Belt } from "@/types/karateka";

interface Props {
  open: boolean;
  examDan?: ExamDan | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ExamDanModal({
  open,
  examDan,
  onClose,
  onSuccess,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [danLevel, setDanLevel] = useState<Belt>("BLACK_ONE" as Belt);
  const [examDate, setExamDate] = useState("");
  const [location, setLocation] = useState("");
  const [certificate, setCertificate] = useState<File | null>(null);

  const isEdit = !!examDan;

  useEffect(() => {
    if (!open) return;

    if (examDan) {
      setDanLevel(examDan.danLevel);
      setExamDate(examDan.examDate ? examDan.examDate.split("T")[0] : "");
      setLocation(examDan.location || "");
      setCertificate(null);
    } else {
      setDanLevel("BLACK_ONE" as Belt);
      setExamDate("");
      setLocation("");
      setCertificate(null);
    }
  }, [examDan, open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (isEdit && examDan) {
        const originalFormattedDate = examDan.examDate
          ? examDan.examDate.split("T")[0]
          : "";

        const payload: UpdateExamDanPayload = {};

        if (danLevel !== examDan.danLevel) {
          payload.danLevel = danLevel;
        }
        if (examDate !== originalFormattedDate) {
          payload.examDate = examDate;
        }
        if (location !== examDan.location) {
          payload.location = location;
        }
        if (certificate) {
          payload.certificate = certificate;
        }

        if (Object.keys(payload).length === 0) {
          toast.info("Tidak ada perubahan data");
          onClose();
          return;
        }

        await updateExamDan(examDan.examDanId, payload);
        toast.success("Data Ujian Dan berhasil diperbarui");
      } else {
        const payload: CreateExamDanPayload = {
          danLevel,
          examDate,
          location,
          certificate: certificate || undefined,
        };

        await createExamDan(payload);
        toast.success("Pengajuan Ujian Dan berhasil dikirim");
      }

      onSuccess();
      handleClose();
    } catch (error: any) {
      console.error("Gagal menyimpan data Ujian Dan:", error);
      toast.error(
        error.response?.data?.message || "Gagal menyimpan data Ujian Dan",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setDanLevel("BLACK_ONE" as Belt);
    setExamDate("");
    setLocation("");
    setCertificate(null);

    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">
            {isEdit ? "Edit Ujian Dan" : "Tambah Ujian Dan"}
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            {isEdit
              ? "Perbarui data riwayat Ujian Dan (Sabuk Hitam)."
              : "Ajukan pencatatan Ujian Dan (Sabuk Hitam) baru."}
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            {/* Tingkatan Dan */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tingkatan Dan
              </label>

              <select
                value={danLevel}
                onChange={(e) => setDanLevel(e.target.value as Belt)}
                className="w-full h-10 border border-gray-300 rounded-lg px-3 text-sm focus:border-blue-500 focus:outline-none"
                required
              >
                <option value="BLACK_ONE">DAN-1</option>
                <option value="BLACK_TWO">DAN-2</option>
                <option value="BLACK_THREE">DAN-3</option>
                <option value="BLACK_FOUR">DAN-4</option>
                <option value="BLACK_FIVE">DAN-5</option>
                <option value="BLACK_SIX">DAN-6</option>
                <option value="BLACK_SEVEN">DAN-7</option>
                <option value="BLACK_EIGHT">DAN-8</option>
                <option value="BLACK_NINE">DAN-9</option>
                <option value="BLACK_TEN">DAN-10</option>
              </select>
            </div>

            {/* Tanggal Ujian */}
            <Input
              type="date"
              label="Tanggal Ujian"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              required
            />
          </div>

          {/* Lokasi Ujian */}
          <Input
            label="Lokasi Ujian"
            placeholder="Contoh: Semarang"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            maxLength={100}
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              File Sertifikat / Ijazah Dan (Gambar)
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setCertificate(e.target.files?.[0] || null)}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />

            {isEdit && examDan?.certificateUrl && !certificate && (
              <p className="mt-1.5 text-xs text-gray-400">
                Sertifikat saat ini:{" "}
                <a
                  href={examDan.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 font-medium underline"
                >
                  Lihat Berkas ↗
                </a>
              </p>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Button type="button" variant="outline" onClick={handleClose}>
              Batal
            </Button>

            <Button type="submit" isLoading={loading}>
              {isEdit ? "Simpan Perubahan" : "Simpan & Ajukan"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
