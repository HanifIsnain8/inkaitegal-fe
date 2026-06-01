import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import NewsCard from "@/components/news/NewsCard";
import Pagination from "@/components/ui/Pagination";
import { getAllNews } from "@/services/newsService";
import type { News } from "@/types/news";

const ITEMS_PER_PAGE = 6;

export default function NewsListPage() {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch news
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await getAllNews();

        setNews(response.data);
      } catch (error) {
        console.error("Gagal mengambil berita:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  // Pagination
  const totalPages = Math.ceil(news.length / ITEMS_PER_PAGE);

  const currentNews = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    const endIndex = startIndex + ITEMS_PER_PAGE;

    return news.slice(startIndex, endIndex);
  }, [currentPage, news]);

  return (
    <section id="berita" className="min-h-screen py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Back */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-red-600 transition-colors mb-10 group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Kembali
        </Link>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-gray-950 tracking-tight">
            Semua Berita
          </h1>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Informasi terbaru mengenai kegiatan, prestasi, dan agenda INKAI Kota
            Tegal.
          </p>

          <div className="w-20 h-1 bg-red-600 rounded-full mx-auto mt-6"></div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center text-gray-500">Memuat berita...</div>
        ) : (
          <>
            {/* Empty State */}
            {news.length === 0 ? (
              <div className="text-center text-gray-500">
                Berita belum tersedia.
              </div>
            ) : (
              <>
                {/* News Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {currentNews.map((article) => (
                    <NewsCard
                      key={article.newsId}
                      newsId={article.newsId}
                      title={article.title}
                      description={article.content}
                      date={`${new Date(article.createdAt)
                        .toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                        .replace(" pukul", "")
                        .replace(".", ":")} WIB`}
                      image={article.imageUrl}
                      author={article.author.name}
                    />
                  ))}
                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
