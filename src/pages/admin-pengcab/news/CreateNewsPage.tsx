import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import NewsForm from "@/components/news/NewsForm";

export default function CreateNewsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Back */}
      <Link
        to="/pusat/berita"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Kembali
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-gray-950">Tambah Berita</h1>

        <p className="text-gray-500 mt-1">
          Tambahkan berita baru untuk website.
        </p>
      </div>

      {/* Form */}
      <NewsForm type="create" />
    </div>
  );
}
