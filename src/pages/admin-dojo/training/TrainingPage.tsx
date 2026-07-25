import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import TrainingTable from "@/components/training/TrainingTable";
import { getAllTrainings } from "@/services/trainingService";
import type { Training } from "@/types/training";
import { useAuth } from "@/context/AuthContext";
import type { PaginationData } from "@/types/pagination";
import Pagination from "@/components/ui/Pagination";
import MonthYearFilter from "@/components/ui/MonthYearFilter";

export default function TrainingPage() {
  const { user } = useAuth();
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [loading, setLoading] = useState(true);

  // Mengubah inisialisasi awal menjadi undefined agar menampilkan semua riwayat di awal
  const [month, setMonth] = useState<number | undefined>(undefined);
  const [year, setYear] = useState<number | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  const fetchTrainings = async () => {
    try {
      setLoading(true);

      const response = await getAllTrainings(
        page,
        10,
        user?.dojo?.dojoId!,
        month ? String(month) : undefined,
        year ? String(year) : undefined,
      );

      setTrainings(response.data.items);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Jika salah satu filter sudah dipilih, tapi pasangannya belum dipilih, JANGAN fetch dulu.
    if ((month && !year) || (!month && year)) {
      return;
    }

    fetchTrainings();
  }, [page, month, year]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            {month || year ? "Latihan" : "Jadwal Latihan"}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {month || year
              ? "Menampilkan latihan berdasarkan filter bulan dan tahun."
              : "Menampilkan riwayat latihan dojo."}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <MonthYearFilter
            month={month}
            year={year}
            onMonthChange={(m) => {
              setPage(1);
              setMonth(m);
            }}
            onYearChange={(y) => {
              setPage(1);
              setYear(y);
            }}
          />

          {/* Menambahkan tombol Reset jika filter bulan atau tahun aktif */}
          {(month || year) && (
            <Button
              variant="outline"
              onClick={() => {
                setPage(1);
                setMonth(undefined);
                setYear(undefined);
              }}
            >
              Reset
            </Button>
          )}

          <Button className="px-4 py-2">
            <Link to="/dojo/latihan/create">Tambah Latihan</Link>
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <TrainingTable
          trainings={trainings}
          loading={loading}
          currentPage={pagination?.page ?? 1}
          limit={pagination?.limit ?? 10}
          onDeleted={fetchTrainings}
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
