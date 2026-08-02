import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CalendarDays, User } from "lucide-react";
import { getNewsById } from "@/services/newsService";
import type { News } from "@/types/news";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function DetailNewsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [news, setNews] = useState<News | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      navigate("/dojo/berita");
      return;
    }

    const fetchNews = async () => {
      try {
        const response = await getNewsById(id);
        setNews(response || null);
      } catch (error) {
        console.error("Gagal mengambil detail berita:", error);
        navigate("/dojo/berita");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [id, navigate]);

  if (loading) {
    return (
      <LoadingSpinner className="h-screen flex items-center justify-center" />
    );
  }

  if (!news) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Link
        to="/dojo/berita"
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
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-black text-gray-950 leading-tight">
          {news.title}
        </h1>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mt-3">
          {/* Date */}
          <div className="flex items-center gap-1.5">
            <CalendarDays size={14} />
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
            <User size={14} />
            <span>{news.author.name}</span>
          </div>

          {news.dojo && (
            <>
              <span>•</span>
              <span className="font-semibold text-blue-600">
                {news.dojo.dojoName}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl mb-10 shadow-lg">
        <img
          src={news.imageUrl}
          alt={news.title}
          loading="lazy"
          className="w-full h-[450px] object-cover"
        />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm">
        <div className="prose prose-base max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
          {news.content}
        </div>
      </div>
    </div>
  );
}
