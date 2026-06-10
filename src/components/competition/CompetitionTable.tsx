import { useMemo, useState } from "react";
import Table from "@/components/ui/Table";
import Pagination from "@/components/ui/Pagination";
import { Button } from "@/components/ui/Button";
import {
  getAchievementLabel,
  getCategoryLabel,
  getLevelLabel,
} from "@/utils/competition";
import type { Competition } from "@/types/competition";

interface Props {
  competitions: Competition[];
  onEdit: (competition: Competition) => void;
  onDelete: (competition: Competition) => void;
  readOnly?: boolean;
}

const ITEMS_PER_PAGE = 5;

export default function CompetitionTable({
  competitions,
  onEdit,
  onDelete,
  readOnly,
}: Props) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(competitions.length / ITEMS_PER_PAGE);
  const currentData = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;

    const end = start + ITEMS_PER_PAGE;

    return competitions.slice(start, end);
  }, [competitions, currentPage]);

  if (competitions.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-dashed border-gray-200 p-10 text-center">
        <h3 className="font-semibold text-gray-700">Belum ada prestasi</h3>

        <p className="text-sm text-gray-500 mt-2">
          Tambahkan riwayat kompetisi karateka menggunakan tombol "Tambah
          Prestasi".
        </p>
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      render: (_: Competition, index: number) =>
        (currentPage - 1) * ITEMS_PER_PAGE + index + 1,
    },

    {
      header: "Nama Kompetisi",
      align: "left" as const,
      render: (item: Competition) => item.competitionName,
    },

    {
      header: "Kategori",
      render: (item: Competition) => getCategoryLabel(item.category),
    },

    {
      header: "Level",
      render: (item: Competition) => getLevelLabel(item.level),
    },

    {
      header: "Prestasi",
      render: (item: Competition) => getAchievementLabel(item.achievement),
    },

    {
      header: "Tanggal",
      render: (item: Competition) =>
        new Date(item.competitionDate).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        }),
    },

    {
      header: "Action",
      render: (item: Competition) =>
        !readOnly && (
          <div className="flex gap-2">
            <Button variant="edit" onClick={() => onEdit(item)}>
              Edit
            </Button>

            <Button variant="danger" onClick={() => onDelete(item)}>
              Hapus
            </Button>
          </div>
        ),
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <Table
        data={currentData}
        columns={columns}
        keyExtractor={(item) => item.competitionId}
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
