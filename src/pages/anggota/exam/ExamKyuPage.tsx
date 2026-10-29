import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import ExamHistoryTable from "@/components/exam/ExamHistoryTable";
import Pagination from "@/components/ui/Pagination";
import { getExamHistory } from "@/services/examService";
import type { ExamHistory } from "@/types/exam";
import type { PaginationData } from "@/types/pagination";

export default function ExamKyuPage() {
  const { user } = useAuth();
  const karatekaId = user?.karateka?.karatekaId;

  const [examHistory, setExamHistory] = useState<ExamHistory[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  const fetchHistory = useCallback(async () => {
    if (!karatekaId) return;

    try {
      setLoading(true);
      const response = await getExamHistory(karatekaId, page, 10);

      setExamHistory(response.data.items);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error("Gagal mengambil riwayat ujian:", error);
    } finally {
      setLoading(false);
    }
  }, [karatekaId, page]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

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
      <div className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Ujian KYU</h1>
          <p className="mt-1 text-sm text-gray-500">
            Daftar riwayat ujian Kyu yang telah dilaksanakan.
          </p>
        </div>
      </div>

      {/* Container Tabel dan Pagination */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <ExamHistoryTable
          examHistory={examHistory}
          loading={loading}
          currentPage={pagination?.page ?? 1}
          limit={pagination?.limit ?? 10}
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
    </div>
  );
}
