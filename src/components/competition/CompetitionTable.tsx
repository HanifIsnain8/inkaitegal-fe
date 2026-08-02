import Table from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import {
  getAchievementLabel,
  getCategoryLabel,
  getLevelLabel,
} from "@/utils/competition";
import type { Competition } from "@/types/competition";

interface Props {
  competitions: Competition[];
  loading?: boolean;
  currentPage?: number;
  limit?: number;
  onEdit?: (competition: Competition) => void;
  onDelete?: (competition: Competition) => void;
  readOnly?: boolean;
}

export default function CompetitionTable({
  competitions,
  loading,
  currentPage = 1,
  limit = 10,
  onEdit,
  onDelete,
  readOnly,
}: Props) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
        Memuat anggota...
      </div>
    );
  }
  if (competitions.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-dashed border-gray-200 p-10 text-center">
        <h3 className="font-semibold text-gray-700">Belum ada prestasi</h3>

        <p className="text-sm text-gray-500 mt-2">
          Tambahkan riwayat kompetisi karateka menggunakan tombol "Tambah
          kompetisi".
        </p>
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      render: (_: Competition, index: number) =>
        (currentPage - 1) * limit + index + 1,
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
            <Button size="sm" variant="edit" onClick={() => onEdit?.(item)}>
              Edit
            </Button>

            <Button size="sm" variant="danger" onClick={() => onDelete?.(item)}>
              Hapus
            </Button>
          </div>
        ),
    },
  ];

  return (
    <div>
      <Table
        data={competitions}
        columns={columns}
        keyExtractor={(item) => item.competitionId}
      />
    </div>
  );
}
