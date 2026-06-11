import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Dojo } from "@/types/dojo";

interface Props {
  open: boolean;
  dojo: Dojo | null;
  onClose: () => void;
  onSubmit: (data: {
    dojoName: string;
    location: string;
    numberPhone: string;
    trainingInfo: string;
  }) => Promise<void>;
}

const initialFormState = {
  dojoName: "",
  location: "",
  numberPhone: "",
  trainingInfo: "",
};

export default function EditDojoModal({
  open,
  dojo,
  onClose,
  onSubmit,
}: Props) {
  const [form, setForm] = useState(initialFormState);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (dojo) {
      setForm({
        dojoName: dojo.dojoName || "",
        location: dojo.location || "",
        numberPhone: dojo.numberPhone || "",
        trainingInfo: dojo.trainingInfo || "",
      });
    } else {
      setForm(initialFormState);
    }
  }, [dojo, open]); // Reset form jika dojo berubah atau modal dibuka kembali

  if (!open) return null;

  // Handler input dinamis agar tidak perlu menulis onChange berulang-ulang
  const handleChange =
    (field: keyof typeof initialFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await onSubmit(form);
      onClose();
    } catch (error) {
      console.error("Failed to update dojo:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      {/* Container Modal */}
      <div className="w-full max-w-2xl bg-white rounded-2xl border border-gray-100 shadow-2xl p-6 transform transition-all animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">
            Edit Informasi Dojo
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Perubahan ini akan langsung diperbarui di halaman publik dojo Anda.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1.5">
              Nama Dojo
            </label>
            <input
              type="text"
              value={form.dojoName}
              onChange={handleChange("dojoName")}
              placeholder="Masukkan nama dojo"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 bg-gray-50/30 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1.5">
              Lokasi
            </label>
            <input
              type="text"
              value={form.location}
              onChange={handleChange("location")}
              placeholder="Alamat lengkap dojo"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 bg-gray-50/30 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1.5">
              Nomor Telepon
            </label>
            <input
              type="tel"
              value={form.numberPhone}
              onChange={handleChange("numberPhone")}
              placeholder="Contoh: 08123456789"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 bg-gray-50/30 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1.5">
              Jadwal Latihan
            </label>
            <textarea
              value={form.trainingInfo}
              onChange={handleChange("trainingInfo")}
              placeholder="Contoh: Senin & Kamis (16:00 - 18:00)"
              rows={4}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 bg-gray-50/30 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all resize-none"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-gray-50">
          <Button
            variant="outline"
            onClick={onClose}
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
              "Simpan Perubahan"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
