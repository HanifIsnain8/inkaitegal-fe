import { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import Pagination from "@/components/ui/Pagination";
import Table from "@/components/ui/Table";
import Badge from "@/components/ui/Badge";
import BeltBadge from "@/components/ui/BeltBadge";
import GenderBadge from "@/components/ui/GenderBadge";
import { Button } from "@/components/ui/Button";

import { getAllKarateka } from "@/services/karatekaService";
import { useAuth } from "@/context/AuthContext";
import { getRoutePrefix } from "@/lib/route";
import { getStatusLabel } from "@/utils/karateka";

import type { Karateka } from "@/types/karateka";
import type { PaginationData } from "@/types/pagination";

type StatusTab = "PENDING" | "REJECTED";

const TABS: { id: StatusTab; label: string }[] = [
  { id: "PENDING", label: "Menunggu Verifikasi" },
  { id: "REJECTED", label: "Ditolak" },
];

export default function RegistrationKaratekaPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const routePrefix = getRoutePrefix(user?.role);

  const [karateka, setKarateka] = useState<Karateka[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<StatusTab>("PENDING");
  const [page, setPage] = useState<number>(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  const dojoId = user?.dojo?.dojoId;

  const fetchRegistration = useCallback(async () => {
    if (!dojoId) return;

    try {
      setLoading(true);

      const response = await getAllKarateka(
        page,
        10,
        undefined, // keyword dihapus
        dojoId,
        activeTab,
      );

      setKarateka(response.data.items);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error("Gagal mengambil data pendaftaran karateka:", error);
    } finally {
      setLoading(false);
    }
  }, [page, activeTab, dojoId]);

  useEffect(() => {
    fetchRegistration();
  }, [fetchRegistration]);

  const handleTabChange = (tab: StatusTab) => {
    setActiveTab(tab);
    setPage(1);
  };

  const columns = useMemo(() => {
    const limit = pagination?.limit ?? 10;
    const currentPage = pagination?.page ?? 1;

    return [
      {
        header: "No",
        render: (_: Karateka, index: number) =>
          (currentPage - 1) * limit + index + 1,
      },
      {
        header: "Nama",
        align: "left" as const,
        render: (item: Karateka) => (
          <span className="font-semibold">{item.name}</span>
        ),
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
        header: "Tanggal Pendaftaran",
        align: "left" as const,
        render: (item: Karateka) => (
          <p className="whitespace-nowrap text-sm text-gray-600">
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
        header: "Status",
        render: (item: Karateka) => (
          <Badge variant={activeTab === "PENDING" ? "warning" : "danger"}>
            {getStatusLabel(item.status)}
          </Badge>
        ),
      },
      {
        header: "Keterangan",
        align: "left" as const,
        render: (item: Karateka) => (
          <p className="whitespace-nowrap text-sm text-gray-600">
            {item.rejectionReason || "-"}
          </p>
        ),
      },
      {
        header: "Aksi",
        render: (item: Karateka) => (
          <div className="flex justify-center">
            {activeTab === "PENDING" ? (
              <Button
                size="sm"
                onClick={() =>
                  navigate(`/${routePrefix}/pendaftaran/${item.karatekaId}`)
                }
              >
                Verifikasi
              </Button>
            ) : (
              <span className="text-gray-400 text-sm">-</span>
            )}
          </div>
        ),
      },
    ];
  }, [pagination, activeTab, routePrefix, navigate]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-gray-100 bg-white p-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Pendaftaran Anggota
          </h1>
          <p className="text-sm text-gray-500">
            Verifikasi data pendaftaran anggota baru.
          </p>
        </div>
      </div>

      {/* Table & Filter Container */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
        {/* Navigation Tabs */}
        <div className="flex gap-2 border-b border-gray-100 p-4">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`border-b-2 px-4 pb-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Table Data */}
        <Table
          data={karateka}
          columns={columns}
          loading={loading}
          keyExtractor={(item) => item.karatekaId}
        />

        {/* Pagination */}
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
