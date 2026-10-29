import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import NewsCard from "@/components/news/NewsCard";
import Pagination from "@/components/ui/Pagination";
import { getAllNews } from "@/services/newsService";
import type { News } from "@/types/news";
import type { PaginationData } from "@/types/pagination";

export default function NewsListPage() {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState<PaginationData | null>(null);

  // Fetch news
  const fetchNews = async () => {
    try {
      const response = await getAllNews(page, 6);

      setNews(response.data.items);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error("Gagal mengambil berita:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, [page]);

  return (
    <section id="berita" className="min-h-screen py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Back */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors mb-10 group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Kembali
        </Link>

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-blue-600"></div>

            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Berita INKAI
            </span>

            <div className="w-10 h-[2px] bg-blue-600"></div>
          </div>

          <h1 className="text-5xl font-black text-gray-950 tracking-tight">
            Informasi & Kegiatan Terkini
          </h1>

          <p className="mt-5 text-gray-600 leading-relaxed">
            Ikuti perkembangan terbaru, kegiatan dojo, prestasi karateka, dan
            berbagai informasi seputar INKAI Kota Tegal.
          </p>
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
                  {news.map((article) => (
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
                      author={article.dojo?.dojoName! || "INKAI Kota Tegal"}
                    />
                  ))}
                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={pagination?.page ?? 1}
                  totalPages={pagination?.totalPages ?? 1}
                  onPageChange={setPage}
                  totalItems={pagination?.totalItems ?? 0}
                  itemsPerPage={pagination?.limit ?? 0}
                />
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
