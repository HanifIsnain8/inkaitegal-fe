import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import type { AttendanceRecapAi } from "@/types/attendance";
import { getAttendanceRecapAi } from "@/services/attendanceService";
import AttendanceRecapAiTable from "@/components/attendances/AttendanceRecapAiTable";

export default function AttendanceRecapAiPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [recaps, setRecaps] = useState<AttendanceRecapAi[]>([]);

  const dojoId = user?.dojo?.dojoId;

  const fetchData = useCallback(async () => {
    // Batalkan fetch jika dojoId belum tersedia
    if (!dojoId) return;

    try {
      setLoading(true);
      const response = await getAttendanceRecapAi(dojoId);
      setRecaps(response.data);
    } catch (error) {
      console.error("Gagal mengambil rekap AI:", error);
    } finally {
      setLoading(false);
    }
  }, [dojoId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Prediksi AI</h1>
          <p className="text-sm text-gray-500">
            Prediksi dan rekapitulasi performa anggota dojo.
          </p>
        </div>
      </div>

      <AttendanceRecapAiTable recaps={recaps} loading={loading} />
    </div>
  );
}
