import { useEffect, useState } from "react";
import { getAllExams } from "@/services/examService";
import type { Exam } from "@/types/exam";
import type { PaginationData } from "@/types/pagination";
import ExamTable from "@/components/exam/Examtable";
import Pagination from "@/components/ui/Pagination";

export default function ExamPage() {
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [exams, setExams] = useState<Exam[]>([]);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  const fetchExam = async (pageNumber = page) => {
    try {
      setLoading(true);
      const response = await getAllExams(pageNumber, 5);
      setExams(response.data.items);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExam(page);
  }, [page]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Ujian Kyu</h1>

          <p className="text-sm text-gray-500">
            Daftar Ujian Kenaikan Tingkat.
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <ExamTable
          exams={exams}
          loading={loading}
          currentPage={pagination?.page ?? 1}
          limit={pagination?.limit ?? 10}
          readonly
          basePath="/dojo/ujian"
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
