import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import Pagination from "@/components/ui/Pagination";
import { getAllNews } from "@/services/newsService";
import type { News } from "@/types/news";
import NewsTable from "@/components/news/NewsTable";
import { useAuth } from "@/context/AuthContext";
import type { PaginationData } from "@/types/pagination";

export default function NewsPage() {
  const { user } = useAuth();
  const [news, setNews] = useState<News[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  const fetchNews = async (pageNumber = page, keyword = search) => {
    if (!user?.userId) return;
    try {
      setLoading(true);

      const response = await getAllNews(
        pageNumber,
        10,
        keyword,
        user?.userId,
        undefined,
      );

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
  }, [user?.userId, page]);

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

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setPage(1);
                    fetchNews(1, search);
                  }
                }}
                placeholder="Cari berita..."
                className="h-10 w-64 px-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <Button
                onClick={() => {
                  setPage(1);
                  fetchNews(1, search);
                }}
              >
                Cari
              </Button>

              {search && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSearch("");
                    setPage(1);
                    fetchNews(1, "");
                  }}
                >
                  Reset
                </Button>
              )}
            </div>
          </div>
        </div>

        <NewsTable
          news={news}
          loading={loading}
          currentPage={pagination?.page ?? 1}
          limit={pagination?.limit ?? 10}
          onDeleted={fetchNews}
        />

        {pagination && pagination.totalItems > 0 && (
          <div className="p-6 border-t border-gray-100">
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={setPage}
              totalItems={pagination.totalItems}
              itemsPerPage={pagination.limit}
            />
          </div>
        )}
      </div>
    </div>
  );
}
