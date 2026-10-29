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
      header: "Pelatih",
      align: "left" as const,
      render: (item: KaratekaAttendance) => {
        const names = item.training.coaches.map((coach) => coach.name);

        if (names.length <= 2) {
          return names.join(", ");
        }

        return `${names.slice(0, 2).join(", ")} +${names.length - 2}`;
      },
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
      header: "Jam",
      render: (item: KaratekaAttendance) =>
        `${new Date(item.training.trainingStart).toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        })} - ${new Date(item.training.trainingEnd).toLocaleTimeString(
          "id-ID",
          {
            hour: "2-digit",
            minute: "2-digit",
          },
        )}`,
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
