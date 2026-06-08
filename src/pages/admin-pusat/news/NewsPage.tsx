import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { getNewsByAuthorId } from "@/services/newsService";
import type { News } from "@/types/news";
import NewsTable from "@/components/news/NewsTable";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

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
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Berita</h1>

          <p className="text-sm text-gray-500">Kelola berita website.</p>
        </div>

        <Button className="px-4 py-2">
          <Link to="/pusat/berita/create">Tambah Berita</Link>
        </Button>
      </div>

      <NewsTable news={news} loading={loading} />
    </div>
  );
}
