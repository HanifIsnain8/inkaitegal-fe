import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Dojo } from "@/types/dojo";

interface Props {
  open: boolean;
  dojo: Dojo | null;
  onClose: () => void;
  onSubmit: (data: {
    dojoName: string;
    description: string;
    location: string;
    numberPhone: string;
    trainingInfo: string;
  }) => Promise<void>;
}

const initialFormState = {
  dojoName: "",
  description: "",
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
        description: dojo.description || "",
        location: dojo.location || "",
        numberPhone: dojo.numberPhone || "",
        trainingInfo: dojo.trainingInfo || "",
      });
    } else {
      setForm(initialFormState);
    }
  }, [dojo, open]);

  if (!open) return null;

  const handleChange =
    (field: keyof typeof initialFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));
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
      <div className="w-full max-w-2xl bg-white rounded-2xl border border-gray-100 shadow-2xl p-6">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">
            Edit Informasi Dojo
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            Perubahan ini akan langsung diperbarui di halaman publik dojo Anda.
          </p>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await handleSubmit();
          }}
        >
          <div className="space-y-4">
            {/* Nama Dojo */}
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                Nama Dojo <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={form.dojoName}
                onChange={handleChange("dojoName")}
                required
                placeholder="Masukkan nama dojo"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 bg-gray-50/30 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
              />
            </div>

            {/* Nomor HP */}
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                Nomor Telepon <span className="text-red-500">*</span>
              </label>

              <input
                type="tel"
                value={form.numberPhone}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    numberPhone: e.target.value.replace(/\D/g, "").slice(0, 15),
                  }))
                }
                required
                minLength={10}
                maxLength={15}
                placeholder="Contoh: 08123456789"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 bg-gray-50/30 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
              />
            </div>

            {/* Lokasi */}
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                Lokasi <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={form.location}
                onChange={handleChange("location")}
                required
                placeholder="Alamat lengkap dojo"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 bg-gray-50/30 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
              />
            </div>

            {/* Jadwal Latihan */}
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                Jadwal Latihan <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={form.trainingInfo}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    trainingInfo: e.target.value,
                  }))
                }
                required
                maxLength={50}
                placeholder="Contoh: Selasa & Kamis (16.00 - 18.00)"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 bg-gray-50/30 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
              />

              <div className="mt-1 flex justify-end">
                <span className="text-xs text-gray-400">
                  {form.trainingInfo.length}/50
                </span>
              </div>
            </div>
            
            {/* Deskripsi */}
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                Deskripsi <span className="text-red-500">*</span>
              </label>

              <textarea
                value={form.description}
                onChange={handleChange("description")}
                required
                rows={3}
                maxLength={250}
                placeholder="Masukkan deskripsi singkat mengenai dojo"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 bg-gray-50/30 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all resize-none"
              />

              <div className="mt-1 flex justify-end">
                <span className="text-xs text-gray-400">
                  {form.description.length}/250
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-gray-100">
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
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700"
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
        </form>
      </div>
    </div>
  );
}
