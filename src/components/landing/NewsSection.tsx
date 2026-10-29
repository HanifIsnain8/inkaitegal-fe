import { ArrowRight } from "lucide-react";
import NewsCard from "../news/NewsCard";
import { getAllNews } from "@/services/newsService";
import type { News } from "@/types/news";
import { useEffect, useState } from "react";

export default function NewsSection() {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await getAllNews(1, 3);

        setNews(response.data.items);
      } catch (error) {
        console.error("Gagal mengambil berita:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <section className="py-24 bg-gray-100" id="berita">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14 pb-4 border-b border-gray-200">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-blue-600"></div>

              <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Berita Terbaru
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-gray-950 tracking-tight">
              Informasi & Kegiatan Terkini
            </h2>
          </div>

          <a
            href="/berita"
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-blue-600 transition-colors uppercase tracking-wider group shrink-0"
          >
            Lihat Semua Berita
            <ArrowRight size={18} />
          </a>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center text-gray-500 py-10">
            Memuat berita...
          </div>
        ) : news.length === 0 ? (
          <div className="text-center text-gray-500 py-10">
            Belum ada berita.
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {news.map((item) => (
              <NewsCard
                key={item.newsId}
                newsId={item.newsId}
                title={item.title}
                description={item.content}
                date={new Date(item.createdAt).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
                image={item.imageUrl}
                author={item.dojo?.dojoName! || "INKAI Kota Tegal"}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
