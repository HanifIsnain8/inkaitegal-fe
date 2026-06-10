import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import Table from "@/components/ui/Table";
import Pagination from "@/components/ui/Pagination";
import type { Training } from "@/types/training";

interface Props {
  trainings: Training[];
  loading: boolean;
  readOnly?: boolean;
}

const ITEMS_PER_PAGE = 5;

export default function TrainingTable({ trainings, loading, readOnly }: Props) {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(trainings.length / ITEMS_PER_PAGE);

  const currentData = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;

    return trainings.slice(start, start + ITEMS_PER_PAGE);
  }, [trainings, currentPage]);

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
        (currentPage - 1) * ITEMS_PER_PAGE + index + 1,
    },

    {
      header: "Judul",
      align: "left" as const,
      render: (item: Training) => item.title,
    },

    {
      header: "Pelatih",
      align: "left" as const,
      render: (item: Training) => item.instructor.name,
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
            Detail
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
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <Table
        data={currentData}
        columns={columns}
        keyExtractor={(item) => item.trainingId}
      />

      <div className="p-6 border-t border-gray-100">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
