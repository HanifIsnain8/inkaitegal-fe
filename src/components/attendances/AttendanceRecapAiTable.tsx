import Table from "@/components/ui/Table";
import type { AttendanceRecapAi } from "@/types/attendance";
import Badge from "../ui/Badge";
import BeltBadge from "../ui/BeltBadge";

interface Props {
  recaps: AttendanceRecapAi[];
  loading: boolean;
}

export default function AttendanceRecapAiTable({ recaps, loading }: Props) {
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
            Belum Ada Prediksi Rekap AI
          </h3>
          <p className="text-sm text-gray-500">
            Belum ada anggota yang memenuhi syarat minimal 10 riwayat kehadiran
            latihan untuk dianalisis oleh AI.
          </p>
        </div>
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      align: "center" as const,
      render: (_: AttendanceRecapAi, index: number) => (
        <span className="text-gray-500 font-medium text-sm">{index + 1}</span>
      ),
    },
    {
      header: "Nama",
      align: "left" as const,
      render: (item: AttendanceRecapAi) => (
        <span className="font-semibold text-gray-900 text-sm">{item.name}</span>
      ),
    },
    {
      header: "Sabuk",
      render: (item: AttendanceRecapAi) => <BeltBadge belt={item.belt} />,
    },
    {
      header: "Tanggal Bergabung",
      render: (item: AttendanceRecapAi) =>
        new Date(item.joinedAt).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
    },
    {
      header: "Kompetesi",
      align: "center" as const,
      render: (item: AttendanceRecapAi) => (
        <span className="text-sm text-gray-700 font-medium">
          {item.competitions}
        </span>
      ),
    },
    {
      header: "Prestasi",
      align: "center" as const,
      render: (item: AttendanceRecapAi) => (
        <span className="text-sm text-gray-700 font-medium">
          {item.achievements}
        </span>
      ),
    },
    {
      header: "Total Latihan",
      align: "center" as const,
      render: (item: AttendanceRecapAi) => (
        <span className="text-sm text-gray-900 font-semibold">
          {item.lastAttendances}
        </span>
      ),
    },
    {
      header: "Status Keaktifan",
      align: "center" as const,
      render: (item: AttendanceRecapAi) => {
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
