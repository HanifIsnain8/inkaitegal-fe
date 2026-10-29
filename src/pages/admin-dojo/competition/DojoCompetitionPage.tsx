import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Pagination from "@/components/ui/Pagination";
import Table from "@/components/ui/Table";
import Badge from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getAllCompetition } from "@/services/competitionService";
import type { Competition } from "@/types/competition";
import type { PaginationData } from "@/types/pagination";
import { useAuth } from "@/context/AuthContext";
import { getRoutePrefix } from "@/lib/route";
import {
  getAchievementLabel,
  getCategoryLabel,
  getCompetitionStatusLabel,
} from "@/utils/competition";
import { ExternalLink } from "lucide-react";

type StatusTab = "PENDING" | "APPROVED" | "REJECTED";

export default function DojoCompetitionPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const routePrefix = getRoutePrefix(user?.role);

  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<StatusTab>("PENDING");
  const [page, setPage] = useState<number>(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  // Fetch data dari Service API
  const fetchCompetitions = useCallback(
    async (pageNumber = page, status = activeTab) => {
      try {
        setLoading(true);

        const response = await getAllCompetition(
          pageNumber,
          10,
          undefined, // karatekaId
          user?.dojo?.dojoId, // Mengambil dojoId dari context user
          status,
        );

        setCompetitions(response.data.items);
        setPagination(response.data.pagination);
      } catch (error) {
        console.error("Gagal mengambil data kompetisi:", error);
      } finally {
        setLoading(false);
      }
    },
    [page, activeTab, user?.dojo?.dojoId],
  );

  useEffect(() => {
    fetchCompetitions(page, activeTab);
  }, [page, activeTab, fetchCompetitions]);

  // Handle pergantian Tab Status
  const handleTabChange = (tab: StatusTab) => {
    setActiveTab(tab);
    setPage(1); // Reset ke halaman 1 saat tab berubah
  };

  const limit = pagination?.limit ?? 10;
  const currentPage = pagination?.page ?? 1;

  // Definisi Kolom Tabel
  const columns = [
    {
      header: "No",
      render: (_: Competition, index: number) =>
        (currentPage - 1) * limit + index + 1,
    },
    {
      header: "Nama",
      align: "left" as const,
      render: (item: Competition) => item.karateka.name,
    },
    {
      header: "Nama Kompetisi",
      align: "left" as const,
      render: (item: Competition) => item.competitionName,
    },
    {
      header: "Kategori",
      render: (item: Competition) => getCategoryLabel(item.category),
    },
    {
      header: "Prestasi",
      render: (item: Competition) => getAchievementLabel(item.achievement),
    },
    {
      header: "Bukti",
      render: (item: Competition) =>
        item.proofUrl ? (
          <a
            href={item.proofUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 hover:underline font-medium"
          >
            <ExternalLink size={14} />
          </a>
        ) : (
          <span className="text-xs text-gray-400 italic">Tidak ada</span>
        ),
    },
    {
      header: "Status",
      render: (item: Competition) => {
        const statusConfig = getCompetitionStatusLabel(item.status);
        return (
          <Badge variant={statusConfig.variant}>{statusConfig.label}</Badge>
        );
      },
    },
    {
      header: "Keterangan",
      align: "left" as const,
      render: (item: Competition) => item.rejectionReason || "-",
    },
    {
      header: "Aksi",
      render: (item: Competition) => (
        <div className="flex gap-2 justify-center">
          {activeTab === "PENDING" ? (
            <Button
              size="sm"
              variant="primary"
              onClick={() =>
                navigate(
                  `/${routePrefix}/kompetisi/verify/${item.competitionId}`,
                )
              }
            >
              Verifikasi
            </Button>
          ) : "-"}
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Verifikasi Kompetisi
          </h1>
          <p className="text-sm text-gray-500">
            verifikasi pengajuan kompetisi dari anggota dojo.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {/* Filter Tab Status */}
        <div className="p-4 border-b border-gray-100 flex gap-2">
          {(["PENDING", "APPROVED", "REJECTED"] as StatusTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`pb-3 px-4 font-medium text-sm border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab === "PENDING" && "Menunggu Verifikasi"}
              {tab === "APPROVED" && "Disetujui"}
              {tab === "REJECTED" && "Ditolak"}
            </button>
          ))}
        </div>

        {/* Custom Table Langsung */}
        <Table
          data={competitions}
          columns={columns}
          loading={loading}
          keyExtractor={(item) => item.competitionId}
        />

        {/* Pagination Component */}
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
