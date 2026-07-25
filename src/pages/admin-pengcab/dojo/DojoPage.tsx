import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DojoTable from "@/components/dojo/DojoTable";
import { getAllDojo } from "@/services/dojoService";
import type { Dojo } from "@/types/dojo";
import { Button } from "@/components/ui/Button";
import type { PaginationData } from "@/types/pagination";
import Pagination from "@/components/ui/Pagination";

export default function DojoPage() {
  const [dojos, setDojos] = useState<Dojo[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  const fetchDojos = async () => {
    try {
      const response = await getAllDojo(page, 10);

      setDojos(response.data.items);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error("Gagal mengambil dojo:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDojos();
  }, [page]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dojo</h1>

          <p className="text-sm text-gray-500">Kelola Data</p>
        </div>

        <Button className="px-4 py-2">
          <Link to="/pusat/dojo/create">Tambah Dojo</Link>
        </Button>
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
