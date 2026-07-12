import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import Table from "@/components/ui/Table";
import type { Training } from "@/types/training";

interface Props {
  trainings: Training[];
  loading: boolean;
  currentPage?: number;
  limit?: number;
  onDeleted?: () => Promise<void>;
  onRefresh?: () => Promise<void>;
  readOnly?: boolean;
}

export default function TrainingTable({
  trainings,
  loading,
  currentPage = 1,
  limit = 10,
  readOnly,
}: Props) {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
        Memuat jadwal latihan...
      </div>
    );
  }

  if (trainings.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center">
        <h3 className="font-semibold text-gray-700">
          Belum ada jadwal latihan
        </h3>
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      render: (_: Training, index: number) =>
        (currentPage - 1) * limit + index + 1,
    },

    {
      header: "Judul",
      align: "left" as const,
      render: (item: Training) => (
        <span className="font-semibold">{item.title}</span>
      ),
    },

    {
      header: "Pelatih",
      align: "left" as const,
      render: (item: Training) => {
        const names = item.coaches.map((coach) => coach.name);

        if (names.length <= 2) {
          return names.join(", ");
        }

        return `${names.slice(0, 2).join(", ")} +${names.length - 2}`;
      },
    },

    {
      header: "Hari",
      render: (item: Training) =>
        new Date(item.trainingStart).toLocaleDateString("id-ID", {
          weekday: "long",
        }),
    },

    {
      header: "Tanggal",
      render: (item: Training) =>
        new Date(item.trainingStart).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
    },

    {
      header: "Jam",
      render: (item: Training) =>
        `${new Date(item.trainingStart).toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        })} - ${new Date(item.trainingEnd).toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        })}`,
    },

    {
      header: "Action",
      render: (item: Training) => (
        <div className="flex gap-2 justify-center">
          <Button
            onClick={() =>
              navigate(
                readOnly
                  ? `/pusat/jadwal/${item.trainingId}`
                  : `/dojo/jadwal/${item.trainingId}`,
              )
            }
          >
            Absensi
          </Button>
          {!readOnly && (
            <Button
              variant="edit"
              onClick={() => navigate(`/dojo/jadwal/edit/${item.trainingId}`)}
            >
              Edit
            </Button>
          )}
        </div>
      ),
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
