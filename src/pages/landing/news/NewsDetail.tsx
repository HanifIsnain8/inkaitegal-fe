import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, CalendarDays, User } from "lucide-react";
import { getNewsById } from "@/services/newsService";
import type { News } from "@/types/news";

export default function NewsDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [news, setNews] = useState<News | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch detail news
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await getNewsById(id!);

        setNews(response || null);
      } catch (error) {
        console.error("Gagal mengambil detail berita:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [id]);

  // Handler untuk kembali ke halaman sebelumnya
  const handleBack = () => {
    if (location.key !== "default") {
      navigate(-1);
    } else {
      navigate("/dojo"); // Fallback jika dibuka langsung dari URL
    }
  };

  // Loading
  if (loading) {
    return (
      <section className="min-h-screen py-24 bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Memuat berita...</p>
      </section>
    );
  }

  // Not Found
  if (!news) {
    return (
      <section className="min-h-screen py-24 bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Berita tidak ditemukan.</p>
      </section>
    );
  }

  return (
    <section className="py-24 bg-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back Button */}
        <button
          onClick={handleBack}
          type="button"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors mb-6 group cursor-pointer"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform duration-200"
          />
          Kembali
        </button>

        {/* Thumbnail */}
        <div className="overflow-hidden rounded-3xl mb-10 shadow-lg">
          <img
            src={news.imageUrl}
            alt={news.title}
            loading="lazy"
            className="w-full object-cover"
          />
        </div>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-5">
          {/* Date */}
          <div className="flex items-center gap-1.5">
            <CalendarDays size={16} />

            <span>
              {new Date(news.createdAt)
                .toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })
                .replace(" pukul", "")
                .replace(".", ":")}{" "}
              WIB
            </span>
          </div>

          <span>•</span>

          {/* Author */}
          <div className="flex items-center gap-1.5">
            <User size={16} />

            <span>{news.author.name}</span>
          </div>

          {/* Dojo */}
          {news.dojo && (
            <>
              <span>•</span>

              <span className="font-medium text-blue-600">
                {news.dojo.dojoName}
              </span>
            </>
          )}
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-8">
          {news.title}
        </h1>

        {/* Content */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
          {news.content}
        </div>
      </div>
    </section>
  );
}
