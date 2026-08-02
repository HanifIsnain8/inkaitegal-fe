import Table from "@/components/ui/Table";
import Badge from "@/components/ui/Badge";
import type { KaratekaAttendance } from "@/types/attendance";
import { getAttendanceStatus } from "@/utils/attendance";

interface Props {
  attendances: KaratekaAttendance[];
  loading: boolean;
}

export default function AttendanceTable({ attendances, loading }: Props) {

  const columns = [
    {
      header: "No",
      render: (_: KaratekaAttendance, index: number) => index + 1,
    },

    {
      header: "Latihan",
      align: "left" as const,
      render: (item: KaratekaAttendance) => item.training.title,
    },

    {
      header: "Tempat",
      align: "left" as const,
      render: (item: KaratekaAttendance) => item.training.dojo.dojoName,
    },

    {
      header: "Tanggal",
      render: (item: KaratekaAttendance) =>
        new Date(item.training.trainingStart).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        }),
    },

    {
      header: "Status",
      render: (item: KaratekaAttendance) => {
        const status = getAttendanceStatus(item.status);

        return <Badge variant={status.variant}>{status.label}</Badge>;
      },
    },
  ];

  return (
    <Table
      data={attendances}
      columns={columns}
      loading={loading}
      keyExtractor={(item) => item.attendanceId}
    />
  );
}
