import Table from "@/components/ui/Table";
import type { AttendanceRecap } from "@/types/attendance";
import Badge from "../ui/Badge";

interface Props {
  recaps: AttendanceRecap[];
  loading: boolean;
}

export default function AttendanceRecapTable({ recaps, loading }: Props) {
  if (loading) {
    return (
      <div className="flex items-center justify-center bg-white rounded-2xl border border-gray-100 p-16 shadow-sm">
        <div className="flex flex-col items-center gap-3 animate-pulse">
          <div className="h-8 w-8 rounded-full border-4 border-blue-600 border-t-transparent animate-spin" />
          <p className="text-sm font-medium text-gray-500">
            Memuat rekap data...
          </p>
        </div>
      </div>
    );
  }

  if (recaps.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-16 text-center shadow-sm">
        <div className="max-w-sm mx-auto flex flex-col items-center gap-2">
          <h3 className="text-lg font-semibold text-gray-800">
            Belum Ada Rekap Kehadiran
          </h3>
          <p className="text-sm text-gray-500">
            Data kehadiran tidak ditemukan atau belum diinput untuk periode ini.
          </p>
        </div>
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      align: "center" as const,
      render: (_: AttendanceRecap, index: number) => (
        <span className="text-gray-500 font-medium text-sm">{index + 1}</span>
      ),
    },
    {
      header: "Nama",
      align: "left" as const,
      render: (item: AttendanceRecap) => (
        <span className="font-semibold text-gray-900 text-sm">{item.name}</span>
      ),
    },
    {
      header: "Hadir",
      align: "center" as const,
      render: (item: AttendanceRecap) => (
        <span className="text-sm text-gray-700 font-medium">
          {item.present}
        </span>
      ),
    },
    {
      header: "Sakit",
      align: "center" as const,
      render: (item: AttendanceRecap) => (
        <span className="text-sm text-gray-700 font-medium">{item.sick}</span>
      ),
    },
    {
      header: "Izin",
      align: "center" as const,
      render: (item: AttendanceRecap) => (
        <span className="text-sm text-gray-700 font-medium">
          {item.permission}
        </span>
      ),
    },
    {
      header: "Alpha",
      align: "center" as const,
      render: (item: AttendanceRecap) => (
        <span
          className={`text-sm font-semibold ${item.absent > 0 ? "text-red-600" : "text-gray-700"}`}
        >
          {item.absent}
        </span>
      ),
    },
    {
      header: "Total Latihan",
      align: "center" as const,
      render: (item: AttendanceRecap) => (
        <span className="text-sm text-gray-900 font-semibold">
          {item.totalAttendance}
        </span>
      ),
    },
    {
      header: "Persentase",
      align: "center" as const,
      render: (item: AttendanceRecap) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
          {item.attendanceRate}%
        </span>
      ),
    },
    {
      header: "Status Keaktifan",
      align: "center" as const,
      render: (item: AttendanceRecap) => {
        if (!item.prediction) {
          return <span className="text-gray-400 text-sm font-bold">-</span>;
        }

        return (
          <Badge variant={item.prediction === "ACTIVE" ? "success" : "danger"}>
            {item.prediction === "ACTIVE" ? "Aktif" : "Tidak Aktif"}
          </Badge>
        );
      },
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <Table
          data={recaps}
          columns={columns}
          keyExtractor={(item) => item.karatekaId}
        />
      </div>
      <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50/60 p-4 backdrop-blur-sm">
        <svg
          className="h-5 w-5 text-blue-600 flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p className="text-xs text-blue-800 leading-relaxed">
          <span className="font-semibold text-blue-900">Keterangan:</span>{" "}
          Status keaktifan diperoleh secara otomatis berdasarkan hasil analisis
          prediksi model Random Forest terhadap riwayat latihan karateka
          (Berdasarkan 10 latihan terakhir).
        </p>
      </div>
    </div>
  );
}
