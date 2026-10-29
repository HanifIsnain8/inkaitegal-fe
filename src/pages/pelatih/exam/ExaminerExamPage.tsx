import { useEffect, useState } from "react";
import type { PaginationData } from "@/types/pagination";
import ExamTable from "@/components/exam/Examtable";
import Pagination from "@/components/ui/Pagination";
import type { Exam } from "@/types/exam";
import { getAllExams } from "@/services/examService";

export default function ExaminerExamPage() {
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
          <h1 className="text-2xl font-bold">Ujian</h1>
          <p className="text-sm text-gray-500">
            Daftar ujian KYU.
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <ExamTable
          exams={exams}
          loading={loading}
          readonly
          currentPage={pagination?.page ?? 1}
          limit={pagination?.limit ?? 10}
          onDeleted={fetchExam}
          basePath="/pelatih/penguji"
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