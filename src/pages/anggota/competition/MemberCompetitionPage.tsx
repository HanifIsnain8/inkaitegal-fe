import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import {
  getAllCompetition,
} from "@/services/competitionService";
import type { Competition } from "@/types/competition";
import type { PaginationData } from "@/types/pagination";
import CompetitionTable from "@/components/competition/CompetitionTable";
import Pagination from "@/components/ui/Pagination";
import { Button } from "@/components/ui/Button";
import { Link } from "react-router-dom";

export default function MemberCompetitionPage() {
  const { user } = useAuth();
  const karatekaId = user?.karateka?.karatekaId;

  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  // Fetch data dari Service API
  const fetchCompetitions = useCallback(
    async (pageNumber = page) => {
      if (!karatekaId) return;

      try {
        setLoading(true);
        const response = await getAllCompetition(pageNumber, 10, karatekaId);

        setCompetitions(response.data.items);
        setPagination(response.data.pagination);
      } catch (error) {
        console.error("Gagal mengambil data prestasi:", error);
        toast.error("Gagal memuat data prestasi");
      } finally {
        setLoading(false);
      }
    },
    [page, karatekaId],
  );

  useEffect(() => {
    fetchCompetitions(page);
  }, [page, fetchCompetitions]);

  if (!karatekaId) {
    return (
      <div className="p-8 text-center text-gray-500">
        Data karateka tidak ditemukan. Harap lengkapi profil Anda terlebih
        dahulu.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header Halaman */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Kompetisi</h1>
          <p className="text-sm text-gray-500 mt-1">
            Daftar riwayat kompetisi dan sertifikat kejuaraan Anda.
          </p>
        </div>
        <Button className="px-4 py-2">
          <Link to="/anggota/kompetisi/create">Tambah Kompetisi</Link>
        </Button>
      </div>

      {/* Container Tabel dan Pagination */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <CompetitionTable
          competitions={competitions}
          loading={loading}
          currentPage={pagination?.page ?? 1}
          limit={pagination?.limit ?? 10}
        />

        {/* Pagination UI Component */}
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
