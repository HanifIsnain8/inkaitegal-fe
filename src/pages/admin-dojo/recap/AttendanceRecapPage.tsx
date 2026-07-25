import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import type { AttendanceRecap } from "@/types/attendance";
import { getAttendanceRecap } from "@/services/attendanceService";
import AttendanceRecapTable from "@/components/attendances/AttendanceRecapTable";
import { exportAttendanceRecapExcel } from "@/utils/exportAttendanceRecapExcel"; // Import fungsi Excel baru
import { Button } from "@/components/ui/Button";

export default function AttendanceRecapPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [recaps, setRecaps] = useState<AttendanceRecap[]>([]);

  const fetchData = async () => {
    try {
      setLoading(true);

      const response = await getAttendanceRecap(
        user?.dojo?.dojoId!,
        month,
        year,
      );

      setRecaps(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [month, year]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Rekap Kehadiran</h1>
          <p className="text-sm text-gray-500">
            Rekap kehadiran anggota berdasarkan bulan.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            disabled={recaps.length === 0 || loading}
            onClick={() =>
              exportAttendanceRecapExcel(
                recaps,
                month,
                year,
                user?.dojo?.dojoName,
              )
            }
          >
            {" "}
            Export
          </Button>

          <select
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="h-10 px-3 border border-gray-300 rounded-lg"
          >
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {new Date(2026, i).toLocaleString("id-ID", {
                  month: "long",
                })}
              </option>
            ))}
          </select>

          <select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="h-10 px-3 border border-gray-300 rounded-lg"
          >
            {Array.from(
              { length: 5 },
              (_, i) => new Date().getFullYear() - 2 + i,
            ).map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      <AttendanceRecapTable recaps={recaps} loading={loading} />
    </div>
  );
}
