import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { getNewsByAuthorId } from "@/services/newsService";
import type { News } from "@/types/news";
import NewsTable from "@/components/news/NewsTable";
import { useAuth } from "@/context/AuthContext";

export default function NewsPage() {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await getNewsByAuthorId(user?.userId || "");

        setNews(response.data);
      } catch (error) {
        console.error("Gagal mengambil berita:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-gray-950">Berita</h1>

          <p className="text-gray-500 mt-1">Kelola berita website.</p>
        </div>

        <Link
          to="/pusat/berita/create"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl font-semibold transition-colors"
        >
          <Plus size={18} />
          Tambah Berita
        </Link>
      </div>

      <NewsTable news={news} loading={loading} />
    </div>
  );
}
