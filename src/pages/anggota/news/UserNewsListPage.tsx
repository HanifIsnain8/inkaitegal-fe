import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Megaphone,
  Image as ImageIcon,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import { getAllNews } from "@/services/newsService";
import Pagination from "@/components/ui/Pagination";
import type { News } from "@/types/news";
import type { PaginationData } from "@/types/pagination";
import { getRoutePrefix } from "@/lib/route";
import { useAuth } from "@/context/AuthContext";

export default function UserNewsListPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [newsList, setNewsList] = useState<News[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);
  const routePrefix = getRoutePrefix(user?.role);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        // Memanggil API dengan parameter page & limit (12 berita per halaman)
        const response = await getAllNews(page, 12);

        // Menyesuaikan dengan struktur response backend: response.data.items
        const items = response?.data?.items || [];
        setNewsList(items);
        setPagination(response?.data?.pagination || null);
      } catch (error) {
        console.error("Gagal mengambil daftar berita:", error);
        setNewsList([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [page]);

  // Format Tanggal
  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Header & Navigasi */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate(-1)}
            type="button"
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Kembali
          </button>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-amber-500" />
            Berita & Pengumuman
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Informasi terbaru seputar kegiatan, kejuaraan, dan pengumuman Dojo.
          </p>
        </div>
      </div>

      {/* Container Berita bergaya Dashboard */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center py-12 text-gray-400 gap-2">
            <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
            <span className="text-xs">Memuat daftar berita...</span>
          </div>
        ) : newsList.length > 0 ? (
          <>
            <div className="space-y-4 divide-y divide-gray-100">
              {newsList.map((item, index) => (
                <div
                  key={item.newsId}
                  className={`${index !== 0 ? "pt-4" : ""} flex gap-4 items-start`}
                >
                  {/* Thumbnail Gambar */}
                  {item.imageUrl ? (
                    <div
                      onClick={() =>
                        navigate(`${routePrefix}/berita/${item.newsId}`)
                      }
                      className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 cursor-pointer"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover hover:scale-105 transition duration-300"
                      />
                    </div>
                  ) : (
                    <div
                      onClick={() =>
                        navigate(`${routePrefix}/berita/${item.newsId}`)
                      }
                      className="w-24 h-24 shrink-0 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200/60 cursor-pointer"
                    >
                      <ImageIcon className="w-6 h-6 opacity-50" />
                    </div>
                  )}

                  {/* Konten Berita */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-1 text-[11px] text-gray-400">
                      {item.createdAt && (
                        <span className="shrink-0 ml-auto">
                          {formatDate(item.createdAt)}
                        </span>
                      )}
                    </div>

                    <h3
                      onClick={() =>
                        navigate(`${routePrefix}/berita/${item.newsId}`)
                      }
                      className="text-sm font-bold text-gray-800 line-clamp-1 leading-snug hover:text-blue-600 transition cursor-pointer"
                    >
                      {item.title}
                    </h3>

                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      {item.content || "-"}
                    </p>

                    {item.author?.username && (
                      <p className="text-[11px] text-gray-400 pt-0.5">
                        Oleh:{" "}
                        <span className="font-medium text-gray-600">
                          {item.author.username}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {pagination && (
              <div className="pt-6 mt-4 border-t border-gray-100">
                <Pagination
                  currentPage={pagination.page ?? 1}
                  totalPages={pagination.totalPages ?? 1}
                  onPageChange={setPage}
                  totalItems={pagination.totalItems ?? 0}
                  itemsPerPage={pagination.limit ?? 0}
                />
              </div>
            )}
          </>
        ) : (
          <p className="text-xs text-gray-400 italic py-8 text-center">
            Belum ada berita terbaru.
          </p>
        )}
      </div>
    </div>
  );
}
