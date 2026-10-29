import { toast } from "sonner";
import { Eye, Trash2, CheckCircle2 } from "lucide-react";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/jpg"];
const MAX_SIZE = 500 * 1024; // 500 KB

interface Props {
  label: string;
  required?: boolean;
  file: File | null;
  preview: string;
  savedLabel: string;
  onChange: (file: File | null, preview: string) => void;
  onView: () => void;
}

export default function FileUploadField({
  label,
  required,
  file,
  preview,
  savedLabel,
  onChange,
  onView,
}: Props) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (!ALLOWED_TYPES.includes(selected.type)) {
      toast.error("Format berkas harus berupa gambar (JPG atau PNG)");
      e.target.value = "";
      return;
    }

    if (selected.size > MAX_SIZE) {
      toast.error("Ukuran berkas maksimal 500 KB");
      e.target.value = "";
      return;
    }

    onChange(selected, URL.createObjectURL(selected));
  };

  return (
    <div>
      <div className="flex justify-between items-baseline mb-2">
        <label className="block text-sm font-medium text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <span className="text-[11px] text-gray-400">
          Format: JPG, PNG (Maks. 500 KB)
        </span>
      </div>

      <div className="space-y-3">
        <input
          type="file"
          accept="image/png, image/jpeg, image/jpg"
          onChange={handleFileChange}
          className="block w-full text-xs text-gray-500 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 file:cursor-pointer cursor-pointer border border-gray-200 rounded-xl p-1 transition-all"
        />

        {preview && (
          <div className="relative group border border-gray-200 rounded-2xl p-2 bg-gray-50/50 hover:border-gray-300 transition-all shadow-sm">
            <div className="relative h-44 w-full rounded-xl overflow-hidden bg-gray-900/5 flex items-center justify-center">
              <img
                src={preview}
                alt={`Preview ${label}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                <button
                  type="button"
                  onClick={onView}
                  className="p-2 bg-white/90 hover:bg-white text-gray-800 rounded-lg text-xs font-semibold shadow-sm transition-transform active:scale-95 flex items-center gap-1.5"
                >
                  <Eye size={14} /> Lihat Penuh
                </button>
                <button
                  type="button"
                  onClick={() => onChange(null, "")}
                  className="p-2 bg-red-500/90 hover:bg-red-600 text-white rounded-lg text-xs font-semibold shadow-sm transition-transform active:scale-95 flex items-center gap-1.5"
                >
                  <Trash2 size={14} /> Hapus
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between px-2 pt-2 text-[11px] text-gray-500">
              <span className="truncate max-w-[180px] font-medium text-gray-700">
                {file ? file.name : savedLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                <CheckCircle2 size={12} /> Siap
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
