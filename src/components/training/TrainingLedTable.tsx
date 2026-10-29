import Table from "@/components/ui/Table";
import type { TrainingLed } from "@/types/training";
import { Button } from "@/components/ui/Button";
import { useNavigate } from "react-router-dom";

interface Props {
  trainings: TrainingLed[];
  loading?: boolean;
  readOnly?: boolean;
}

export default function TrainingLedTable({
  trainings,
  loading = false,
  readOnly = false,
}: Props) {
  const navigate = useNavigate();

  const columns = [
    {
      header: "No",
      render: (_: TrainingLed, index: number) => index + 1,
    },
    {
      header: "Latihan",
      align: "left" as const,
      render: (item: TrainingLed) => item.title,
    },
    {
      header: "Dojo",
      render: (item: TrainingLed) => item.dojo.dojoName,
    },
    {
      header: "Tanggal",
      render: (item: TrainingLed) =>
        new Date(item.trainingStart).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        }),
    },
    {
      header: "Jam",
      render: (item: TrainingLed) =>
        `${new Date(item.trainingStart).toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        })} - ${new Date(item.trainingEnd).toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        })}`,
    },
    {
      header: "Hadir",
      render: (item: TrainingLed) => `${item.participantCount} Karateka`,
    },
    ...(!readOnly
      ? [
          {
            header: "Aksi",
            render: (item: TrainingLed) => (
              <Button
                size="sm"
                variant="primary"
                onClick={() =>
                  navigate(`/pelatih/latihan/${item.trainingId}`)
                }
              >
                Absensi
              </Button>
            ),
          },
        ]
      : []),
  ];

  return (
    <Table
      data={trainings}
      columns={columns}
      loading={loading}
      keyExtractor={(item) => item.trainingId}
    />
  );
}
