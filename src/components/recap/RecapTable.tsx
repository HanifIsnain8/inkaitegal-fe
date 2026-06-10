import Table from "@/components/ui/Table";
import type { AttendanceRecap } from "@/types/attendance";

interface Props {
  recaps: AttendanceRecap[];
  loading: boolean;
}

export default function AttendanceRecapTable({ recaps, loading }: Props) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
        Memuat rekap...
      </div>
    );
  }

  if (recaps.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center">
        <h3 className="font-semibold text-gray-700">
          Belum ada rekap kehadiran
        </h3>
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      render: (_: AttendanceRecap, index: number) => index + 1,
    },
    {
      header: "Nama",
      align: "left" as const,
      render: (item: AttendanceRecap) => item.name,
    },
    {
      header: "Total Latihan",
      render: (item: AttendanceRecap) => item.totalAttendance,
    },
    {
      header: "Hadir",
      render: (item: AttendanceRecap) => item.present,
    },
    {
      header: "Sakit",
      render: (item: AttendanceRecap) => item.sick,
    },
    {
      header: "Izin",
      render: (item: AttendanceRecap) => item.permission,
    },
    {
      header: "Alpha",
      render: (item: AttendanceRecap) => item.absent,
    },
    {
      header: "Persentase",
      render: (item: AttendanceRecap) => `${item.attendanceRate}%`,
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <Table
        data={recaps}
        columns={columns}
        keyExtractor={(item) => item.karatekaId}
      />
    </div>
  );
}
