import { useEffect, useState } from "react";
import type { KaratekaAttendance } from "@/types/attendance";
import { useAuth } from "@/context/AuthContext";
import type { PaginationData } from "@/types/pagination";
import Pagination from "@/components/ui/Pagination";
import MonthYearFilter from "@/components/ui/MonthYearFilter";
import { getAttendancesByKaratekaId } from "@/services/karatekaService";
import AttendanceTable from "@/components/attendances/AtendancesTable";

export default function MemberTrainingPage() {
  const { user } = useAuth();
  const karatekaId = user?.karateka?.karatekaId;

  const [attendances, setAttendances] = useState<KaratekaAttendance[]>([]);
  const [loading, setLoading] = useState(true);

  const currentDate = new Date();
  const [month, setMonth] = useState<number | undefined>(
    currentDate.getMonth() + 1,
  );
  const [year, setYear] = useState<number | undefined>(
    currentDate.getFullYear(),
  );
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  const fetchAttendances = async () => {
    if (!karatekaId) return;

    try {
      setLoading(true);

      const response = await getAttendancesByKaratekaId(
        karatekaId,
        page,
        10,
        month ? String(month) : undefined,
        year ? String(year) : undefined,
      );

      setAttendances(response.data.items);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if ((month && !year) || (!month && year)) {
      return;
    }

    fetchAttendances();
  }, [page, month, year, karatekaId]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header & Filter */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            Jadwal Latihan
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Daftar jadwal latihan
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
        </div>
      </div>

      {/* Tabel & Pagination */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <AttendanceTable attendances={attendances} loading={loading} />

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
