import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Pagination from "@/components/ui/Pagination";
import Table from "@/components/ui/Table";
import Badge from "@/components/ui/Badge";
import BeltBadge from "@/components/ui/BeltBadge";
// import GenderBadge from "@/components/ui/GenderBadge";
import { Button } from "@/components/ui/Button";
import { getAllKarateka } from "@/services/karatekaService";
import { getRoleLabel, getStatusLabel } from "@/utils/karateka";
import type { Karateka } from "@/types/karateka";
import type { PaginationData } from "@/types/pagination";
import GenderBadge from "@/components/ui/GenderBadge";

export default function KaratekaPage() {
  const navigate = useNavigate();

  const [karateka, setKarateka] = useState<Karateka[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  const fetchKarateka = async () => {
    try {
      setLoading(true);

      const response = await getAllKarateka(page, 10, keyword);

      setKarateka(response.data.items);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKarateka();
  }, [page, keyword]);

  const columns = [
    {
      header: "No",
      render: (_: Karateka, index: number) =>
        (page - 1) * (pagination?.limit ?? 10) + index + 1,
    },

    {
      header: "Nama",
      align: "left" as const,
      render: (item: Karateka) => (
        <span className="font-semibold">{item.name}</span>
      ),
    },

    {
      header: "Dojo",
      align: "left" as const,
      render: (item: Karateka) => item.dojo?.dojoName ?? "-",
    },

    {
      header: "Jenis Kelamin",
      render: (item: Karateka) => <GenderBadge gender={item.gender} />,
    },

    {
      header: "Sabuk",
      render: (item: Karateka) => <BeltBadge belt={item.belt} />,
    },

    {
      header: "Role",
      render: (item: Karateka) => (
        <Badge variant={item.user.role === "MEMBER" ? "info" : "success"}>
          {getRoleLabel(item.user.role)}
        </Badge>
      ),
    },

    {
      header: "Status",
      render: (item: Karateka) => (
        <Badge variant={item.status === "ACTIVE" ? "success" : "danger"}>
          {getStatusLabel(item.status)}
        </Badge>
      ),
    },

    {
      header: "Action",
      render: (item: Karateka) => (
        <Button
          size="sm"
          onClick={() => navigate(`/pusat/anggota/${item.karatekaId}`)}
        >
          Detail
        </Button>
      ),
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Karateka</h1>

          <p className="text-sm text-gray-500">
            Daftar Data karateka Inkai Kota Tegal
          </p>
        </div>
      </div>
      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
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
        <Table
          data={karateka}
          columns={columns}
          loading={loading}
          keyExtractor={(item) => item.karatekaId}
        />

        {!loading && pagination && (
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
