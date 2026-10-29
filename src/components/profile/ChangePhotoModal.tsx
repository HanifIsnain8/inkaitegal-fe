import { useState, useRef } from "react";
import { toast } from "sonner";
import { Upload, X, Info } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface Props {
  open: boolean;
  currentPhotoUrl?: string;
  onClose: () => void;
  onSubmit: (file: File) => Promise<void>;
}

export default function ChangePhotoModal({
  open,
  currentPhotoUrl,
  onClose,
  onSubmit,
}: Props) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Format File Salah", {
        description: "Pilih file gambar (JPG, PNG, WEBP).",
      });
      return;
    }

    if (file.size > 0.5 * 1024 * 1024) {
      toast.error("Ukuran Terlalu Besar", {
        description: "Ukuran foto maksimal 500 KB (0.5 MB).",
      });
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleClose = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    onClose();
  };

  const handleSubmit = async () => {
    if (!selectedFile) return;

    try {
      setLoading(true);
      await onSubmit(selectedFile);
      toast.success("Berhasil", {
        description: "Foto profil berhasil diperbarui.",
      });
      handleClose();
    } catch (error: any) {
      toast.error("Gagal", {
        description:
          error?.response?.data?.message || "Gagal mengunggah foto profil.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Ubah Foto Profil</h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Preview Container */}
        <div className="flex flex-col items-center justify-center my-6">
          <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-dashed border-gray-200 flex items-center justify-center bg-gray-50 relative">
            {previewUrl || currentPhotoUrl ? (
              <img
                src={previewUrl || currentPhotoUrl}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <Upload className="text-gray-400" size={32} />
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          <Button
            type="button"
            variant="outline"
            className="mt-4 text-xs h-9"
            onClick={() => fileInputRef.current?.click()}
          >
            Pilih Foto Baru
          </Button>

          {/* Informasi Ketentuan File */}
          <div className="mt-4 w-full p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2.5 text-left">
            <Info size={16} className="text-slate-400 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-500 leading-relaxed">
              Format yang didukung:{" "}
              <span className="font-semibold text-slate-700">
                JPG, PNG
              </span>
              . Maksimal ukuran file{" "}
              <span className="font-semibold text-slate-700">
                500 KB (0.5 MB)
              </span>
              .
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6">
          <Button variant="outline" onClick={handleClose} disabled={loading}>
            Batal
          </Button>
          <Button
            onClick={handleSubmit}
            isLoading={loading}
            disabled={!selectedFile}
          >
            Simpan Foto
          </Button>
        </div>
      </div>
    </div>
  );
}
