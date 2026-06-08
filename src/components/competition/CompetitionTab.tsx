import { Button } from "@/components/ui/Button";
import CompetitionTable from "@/components/competition/CompetitionTable";
import type { Competition } from "@/types/competition";

interface Props {
  competitions: Competition[];
  onAdd: () => void;
  onEdit: (competition: Competition) => void;
  onDelete: (competition: Competition) => void;
  readOnly?: boolean;
}

export default function CompetitionTab({
  competitions,
  onAdd,
  onEdit,
  onDelete,
  readOnly,
}: Props) {
  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold">Riwayat Prestasi</h2>

        {!readOnly && <Button onClick={onAdd}>Tambah Prestasi</Button>}
      </div>

      <CompetitionTable
        competitions={competitions}
        onEdit={onEdit}
        onDelete={onDelete}
        readOnly={readOnly}
      />
    </>
  );
}
