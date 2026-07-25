import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import type { Karateka } from "@/types/karateka";
import { Button } from "@/components/ui/Button";
import { getAllKarateka } from "@/services/karatekaService";
import KaratekaTable from "@/components/karateka/KaratekaTable";
import type { PaginationData } from "@/types/pagination";
import Pagination from "@/components/ui/Pagination";

export default function KaratekaPage() {
  const { user } = useAuth();
  const [karateka, setKarateka] = useState<Karateka[]>([]);
  const [search, setSearch] = useState("");
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  const fetchKarateka = async () => {
    if (!user?.dojo?.dojoId) return;

    try {
      setLoading(true);

      const response = await getAllKarateka(page, 10, keyword, user.dojo.dojoId);

      setKarateka(response.data.items);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.dojo?.dojoId) {
      fetchKarateka();
    }
  }, [page, keyword, user?.dojo?.dojoId]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Anggota</h1>

          <p className="text-sm text-gray-500">Kelola anggota dojo.</p>
        </div>

        <Button className="px-4 py-2">
          <Link to="/dojo/anggota/create">Tambah Anggota</Link>
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {/* Filter */}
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
                    setKeyword(search);
                  }
                }}
                placeholder="Cari nama anggota..."
                className="h-10 w-64 px-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <Button
                onClick={() => {
                  setPage(1);
                  setKeyword(search);
                }}
              >
                Cari
              </Button>

              {search && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSearch("");
                    setKeyword("");
                    setPage(1);
                  }}
                >
                  Reset
                </Button>
              )}
            </div>
          </div>
        </div>

        <KaratekaTable
          karateka={karateka}
          loading={loading}
          currentPage={pagination?.page ?? 1}
          limit={pagination?.limit ?? 10}
          onDeleted={fetchKarateka}
          onRefresh={fetchKarateka}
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
