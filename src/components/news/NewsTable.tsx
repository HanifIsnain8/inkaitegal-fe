import { useMemo, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import Pagination from "@/components/ui/Pagination";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Table from "@/components/ui/Table";
import type { News } from "@/types/news";
import { deleteNews } from "@/services/newsService";
import { getRoutePrefix } from "@/lib/route";
import { useAuth } from "@/context/AuthContext";

interface Props {
  news: News[];
  loading: boolean;
}

const ITEMS_PER_PAGE = 5;

export default function NewsTable({ news, loading }: Props) {
  const [currentPage, setCurrentPage] = useState(1);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedNews, setSelectedNews] = useState<News | null>(null);
  const totalPages = Math.ceil(news.length / ITEMS_PER_PAGE);

  const { user } = useAuth();
  const routePrefix = getRoutePrefix(user?.role);

  const currentNews = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return news.slice(startIndex, endIndex);
  }, [currentPage, news]);

  // open dialog
  const handleOpenDelete = (item: News) => {
    setSelectedNews(item);
    setOpenDialog(true);
  };

  // confirm delete
  const handleDelete = async () => {
    if (!selectedNews) return;

    try {
      console.log("hapus berita:", selectedNews.newsId);

      await deleteNews(selectedNews.newsId);

      setOpenDialog(false);
      setSelectedNews(null);
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-gray-500">
        Memuat berita...
      </div>
    );
  }

  if (news.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-gray-500">
        Belum ada berita.
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <Table
          data={currentNews}
          columns={[
            {
              header: "No",
              render: (_: News, index: number) => (
                <span className="text-sm font-medium text-gray-700">
                  {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                </span>
              ),
            },

            {
              header: "Gambar",
              render: (item: News) => (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-20 h-14 rounded-xl object-cover"
                />
              ),
            },

            {
              header: "Judul",
              render: (item: News) => (
                <div className="max-w-[240px]">
                  <h3 className="font-semibold text-gray-950 line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              ),
            },

            {
              header: "Content",
              render: (item: News) => (
                <p className="text-sm text-gray-600 line-clamp-2 max-w-[320px]">
                  {item.content}
                </p>
              ),
            },

            {
              header: "Tanggal",
              render: (item: News) => (
                <p className="text-sm text-gray-600 whitespace-nowrap">
                  {`${new Date(item.createdAt)
                    .toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                    .replace(" pukul", "")
                    .replace(".", ":")} WIB`}
                </p>
              ),
            },

            {
              header: "Action",
              render: (item: News) => (
                <div className="flex items-center justify-center gap-2">
                  {/* Edit */}
                  <Link
                    to={`${routePrefix}/berita/edit/${item.newsId}`}
                    className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-yellow-50 hover:text-yellow-600 hover:border-yellow-200 transition"
                  >
                    <Pencil size={16} />
                  </Link>

                  {/* Delete */}
                  <button
                    onClick={() => handleOpenDelete(item)}
                    className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ),
            },
          ]}
          keyExtractor={(item) => item.newsId}
        />

        {/* Pagination */}
        <div className="p-6 border-t border-gray-100">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      {/* Confirm Dialog */}
      <ConfirmDialog
        open={openDialog}
        title="Hapus Berita"
        description={`Apakah yakin ingin menghapus berita "${selectedNews?.title}" ?`}
        confirmText="Hapus"
        cancelText="Batal"
        danger
        onConfirm={handleDelete}
        onCancel={() => {
          setOpenDialog(false);
          setSelectedNews(null);
        }}
      />
    </>
  );
}
