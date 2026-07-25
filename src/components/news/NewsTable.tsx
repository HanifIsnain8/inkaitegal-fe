import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Table from "@/components/ui/Table";
import type { News } from "@/types/news";
import { deleteNews } from "@/services/newsService";
import { getRoutePrefix } from "@/lib/route";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";

interface Props {
  news: News[];
  loading: boolean;
  currentPage?: number;
  limit?: number;
  readOnly?: boolean; // Prop baru untuk mode readOnly
  onDeleted?: () => Promise<void>;
}

export default function NewsTable({
  news,
  loading,
  currentPage = 1,
  limit = 10,
  readOnly = false, // Default false
  onDeleted,
}: Props) {
  const navigate = useNavigate();
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedNews, setSelectedNews] = useState<News | null>(null);
  const { user } = useAuth();
  const routePrefix = getRoutePrefix(user?.role);

  const handleOpenDelete = (item: News) => {
    setSelectedNews(item);
    setOpenDialog(true);
  };

  const handleDelete = async () => {
    if (!selectedNews) return;

    try {
      const response = await deleteNews(selectedNews.newsId);

      toast.success(response.message);

      setOpenDialog(false);

      setSelectedNews(null);

      await onDeleted?.();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Gagal menghapus berita");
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
      <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center">
        <h3 className="font-semibold text-gray-700">Belum ada berita</h3>
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      render: (_: News, index: number) => (
        <span className="text-sm font-medium text-gray-700">
          {(currentPage - 1) * limit + index + 1}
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
      align: "left" as const,
      render: (item: News) => (
        <div className="max-w-[240px]">
          <h3 className="font-semibold text-gray-950 line-clamp-2">
            {item.title}
          </h3>
        </div>
      ),
    },

    {
      header: "Konten",
      align: "left" as const,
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
          <Button
            size="sm"
            onClick={() => navigate(`${routePrefix}/berita/${item.newsId}`)}
          >
            Detail
          </Button>

          {/* Sembunyikan tombol Edit dan Hapus jika readOnly */}
          {!readOnly && (
            <>
              <Button
                size="sm"
                variant="edit"
                onClick={() =>
                  navigate(`${routePrefix}/berita/edit/${item.newsId}`)
                }
              >
                Edit
              </Button>

              <Button
                size="sm"
                variant="danger"
                onClick={() => handleOpenDelete(item)}
              >
                Hapus
              </Button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <>
      <div>
        <Table
          data={news}
          columns={columns}
          keyExtractor={(item) => item.newsId}
        />

        {!readOnly && (
          <ConfirmDialog
            open={openDialog}
            title="Hapus Berita"
            description={`Apakah yakin ingin menghapus berita "${selectedNews?.title}"?`}
            confirmText="Hapus"
            cancelText="Batal"
            danger
            onConfirm={handleDelete}
            onCancel={() => {
              setOpenDialog(false);
              setSelectedNews(null);
            }}
          />
        )}
      </div>
    </>
  );
}
