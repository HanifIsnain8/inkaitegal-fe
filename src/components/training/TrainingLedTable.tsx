import Table from "@/components/ui/Table";
import type { TrainingLed } from "@/types/training";

interface Props {
  trainings: TrainingLed[];
}

export default function TrainingLedTable({ trainings }: Props) {
  if (trainings.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center">
        <h3 className="font-semibold text-gray-700">
          Belum memiliki riwayat melatih
        </h3>
      </div>
    );
  }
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
      header: "Peserta",
      render: (item: TrainingLed) => `${item.participantCount} Karateka`,
    },
  ];

  return (
    <Table
      data={trainings}
      columns={columns}
      keyExtractor={(item) => item.trainingId}
    />
  );
}
