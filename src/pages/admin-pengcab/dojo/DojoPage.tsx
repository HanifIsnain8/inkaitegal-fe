import { useEffect, useState } from "react";
import DojoTable from "@/components/dojo/DojoTable";
import { getAllDojo } from "@/services/dojoService";
import type { Dojo } from "@/types/dojo";
import type { PaginationData } from "@/types/pagination";
import Pagination from "@/components/ui/Pagination";
import { Filter } from "lucide-react";

export default function DojoPage() {
  const [dojos, setDojos] = useState<Dojo[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<"ACTIVE" | "INACTIVE">("ACTIVE");
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  const fetchDojos = async () => {
    try {
      setLoading(true);
      const response = await getAllDojo(page, 10, status);

      setDojos(response.data.items);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error("Gagal mengambil dojo:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (newStatus: "ACTIVE" | "INACTIVE") => {
    setStatus(newStatus);
    setPage(1);
  };
  useEffect(() => {
    fetchDojos();
  }, [page, status]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header & Filter */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Data Dojo</h1>
          <p className="text-sm text-gray-500">Kelola data dojo</p>
        </div>

        {/* Dropdown Filter Status (Hanya Aktif & Tidak Aktif) */}
        <div className="flex items-center gap-2">
          <div className="relative flex items-center">
            <Filter
              size={16}
              className="absolute left-3 text-gray-400 pointer-events-none"
            />
            <select
              value={status}
              onChange={(e) => handleStatusChange(e.target.value as any)}
              className="h-10 pl-9 pr-8 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 focus:outline-none focus:border-blue-500 cursor-pointer appearance-none"
            >
              <option value="ACTIVE">Aktif</option>
              <option value="INACTIVE">Tidak Aktif</option>
            </select>
            <div className="absolute right-3 pointer-events-none text-xs text-gray-400">
              ▼
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <DojoTable
          dojos={dojos}
          loading={loading}
          currentPage={pagination?.page ?? 1}
          limit={pagination?.limit ?? 10}
          onRefresh={fetchDojos}
        />
        {pagination && pagination.totalItems > 0 && (
          <div className="p-6 border-t border-gray-100">
            <Pagination
              currentPage={pagination?.page ?? 1}
              totalPages={pagination?.totalPages ?? 1}
              onPageChange={setPage}
              totalItems={pagination?.totalItems ?? 0}
              itemsPerPage={pagination?.limit ?? 10}
            />
          </div>
        )}
      </div>
    </div>
  );
}
