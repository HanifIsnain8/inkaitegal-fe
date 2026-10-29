import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import Pagination from "@/components/ui/Pagination";
import { getExamDans } from "@/services/examDanService";
import type { ExamDan } from "@/types/examDan";
import type { PaginationData } from "@/types/pagination";
import { toast } from "sonner";
import ExamDanTable from "@/components/exam/ExamDanTable";
import ExamDanModal from "@/components/exam/ExamDanModal";

export default function ExamDanPage() {
  const { user } = useAuth();
  const karatekaId = user?.karateka?.karatekaId;

  const [examDans, setExamDans] = useState<ExamDan[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  // State untuk Modal (Create & Edit)
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [selectedExamDan, setSelectedExamDan] = useState<ExamDan | null>(null);

  const fetchExamDanHistory = useCallback(async () => {
    if (!karatekaId) return;

    try {
      setLoading(true);
      const response = await getExamDans({
        karatekaId,
        page,
        limit: 10,
      });

      setExamDans(response.data.items);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error("Gagal mengambil riwayat Ujian Dan:", error);
      toast.error("Gagal memuat riwayat Ujian Dan.");
    } finally {
      setLoading(false);
    }
  }, [karatekaId, page]);

  useEffect(() => {
    fetchExamDanHistory();
  }, [fetchExamDanHistory]);

  const handleOpenCreate = () => {
    setSelectedExamDan(null);
    setOpenModal(true);
  };

  const handleOpenEdit = (item: ExamDan) => {
    setSelectedExamDan(item);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedExamDan(null);
  };

  if (!karatekaId) {
    return (
      <div className="p-8 text-center text-gray-500">
        Data karateka tidak ditemukan. Harap lengkapi profil Anda terlebih
        dahulu.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header Halaman */}
      <div className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Ujian DAN</h1>
          <p className="mt-1 text-sm text-gray-500">
            Daftar riwayat ujian DAN.
          </p>
        </div>
        <Button onClick={handleOpenCreate}>+ Ajukan Ujian Dan</Button>
      </div>

      {/* Container Tabel dan Pagination */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <ExamDanTable
          examDans={examDans}
          loading={loading}
          currentPage={pagination?.page ?? 1}
          limit={pagination?.limit ?? 10}
          onEdit={handleOpenEdit}
        />

        {/* Pagination UI Component */}
        {pagination && pagination.totalItems > 0 && (
          <div className="border-t border-gray-100 p-6">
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

      {/* Modal Form Pengajuan / Edit */}
      <ExamDanModal
        open={openModal}
        examDan={selectedExamDan}
        onClose={handleCloseModal}
        onSuccess={fetchExamDanHistory}
      />
    </div>
  );
}
