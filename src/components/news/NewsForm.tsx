import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ImagePlus, FileText } from "lucide-react";
import { createNews, updateNews } from "@/services/newsService";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { getRoutePrefix } from "@/lib/route";
import { useAuth } from "@/context/AuthContext";

interface Props {
  type: "create" | "edit";

  initialData?: {
    title: string;
    content: string;
    imageUrl?: string;
  };

  newsId?: string;
}

export default function NewsForm({ type, initialData, newsId }: Props) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(initialData?.title || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();
  const routePrefix = getRoutePrefix(user?.role);

  // Preview image baru
  const previewImage = image
    ? URL.createObjectURL(image)
    : initialData?.imageUrl;

  // Submit
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      // CREATE
      if (type === "create") {
        if (!image) {
          alert("Gambar wajib dipilih");
          return;
        }

        await createNews({
          title,
          content,
          image,
        });
      }

      // EDIT
      else {
        await updateNews(newsId!, {
          title,
          content,
          image,
        });
      }

      navigate(`${routePrefix}/berita`);
    } catch (error) {
      console.error("Gagal menyimpan berita:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-gray-100 p-8 space-y-6"
    >
      {/* Title */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Judul
        </label>

        <div className="relative">
          <FileText
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10"
          />

          <Input
            type="text"
            placeholder="Masukkan judul berita"
            className="h-12 pl-11 pr-4"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
      </div>

      {/* Content */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Content
        </label>

        <textarea
          rows={10}
          placeholder="Masukkan isi berita"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 hover:shadow-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
          required
        />
      </div>

      {/* Image Upload */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Gambar
        </label>

        <label className="border-2 border-dashed border-gray-200 rounded-2xl min-h-[240px] flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition overflow-hidden relative">
          {/* Preview */}
          {previewImage ? (
            <img
              src={previewImage}
              alt="preview"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center">
              <ImagePlus size={42} className="text-gray-400 mb-3" />

              <p className="text-sm text-gray-500">Klik untuk upload gambar</p>
            </div>
          )}

          {/* Overlay */}
          {previewImage && (
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition flex items-center justify-center">
              <p className="text-white font-semibold">Ganti Gambar</p>
            </div>
          )}

          <input
            type="file"
            accept="image/png,image/jpeg,image/jpg"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];

              if (!file) return;

              const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];

              if (!allowedTypes.includes(file.type)) {
                alert("File harus berupa JPG, JPEG, atau PNG");
                e.target.value = "";
                return;
              }

              const maxSize = 1024 * 1024; // 1 MB

              if (file.size > maxSize) {
                alert("Ukuran gambar maksimal 1 MB");
                e.target.value = "";
                return;
              }

              setImage(file);
            }}
          />
        </label>
        <p className="mt-2 text-sm text-gray-500">
          Format JPG, JPEG, atau PNG. Ukuran maksimal 1 MB.
        </p>

        {/* File Name */}
        {image && <p className="mt-3 text-sm text-gray-600">{image.name}</p>}
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4">
        <Button type="submit" disabled={loading}>
          {loading
            ? "Menyimpan..."
            : type === "create"
              ? "Tambah Berita"
              : "Simpan Perubahan"}
        </Button>
      </div>
    </form>
  );
}
