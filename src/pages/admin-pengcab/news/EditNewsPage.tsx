import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import type { News } from "@/types/news";
import { getNewsById } from "@/services/newsService";
import NewsForm from "@/components/news/NewsForm";

export default function EditNewsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [news, setNews] = useState<News | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await getNewsById(id!);

        setNews(response);
      } catch (error) {
        console.error("Gagal mengambil berita:", error);

        navigate("/pusat/berita");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500">Memuat berita...</div>
    );
  }

  if (!news) return null;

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
        <h1 className="text-3xl font-black text-gray-950">Edit Berita</h1>

        <p className="text-gray-500 mt-1">Perbarui data berita.</p>
      </div>

      {/* Form */}
      <NewsForm
        type="edit"
        newsId={news.newsId}
        initialData={{
          title: news.title,
          content: news.content,
          imageUrl: news.imageUrl,
        }}
      />
    </div>
  );
}
