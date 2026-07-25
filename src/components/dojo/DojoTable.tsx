import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Table from "@/components/ui/Table";
import Badge from "@/components/ui/Badge";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { Button } from "@/components/ui/Button";
import { getStatusLabel } from "@/utils/karateka";
import { updateDojoStatus } from "@/services/dojoService";
import type { Dojo } from "@/types/dojo";

interface Props {
  dojos: Dojo[];
  loading: boolean;
  currentPage?: number;
  limit?: number;
  onRefresh?: () => Promise<void>;
}

export default function DojoTable({
  dojos,
  loading,
  currentPage = 1,
  limit = 10,
  onRefresh,
}: Props) {
  const navigate = useNavigate();
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedDojo, setSelectedDojo] = useState<Dojo | null>(null);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
        Memuat dojo...
      </div>
    );
  }

  const handleOpenStatusDialog = (dojo: Dojo) => {
    setSelectedDojo(dojo);
    setOpenDialog(true);
  };

  const handleToggleStatus = async () => {
    if (!selectedDojo) return;

    try {
      await updateDojoStatus(
        selectedDojo.dojoId,
        selectedDojo.dojoStatus === "ACTIVE" ? "INACTIVE" : "ACTIVE",
      );

      await onRefresh?.();

      setOpenDialog(false);
      setSelectedDojo(null);
    } catch (error) {
      console.error(error);
    }
  };

  const columns = [
    {
      header: "No",
      render: (_: Dojo, index: number) => (currentPage - 1) * limit + index + 1,
    },

    {
      header: "Nama Dojo",
      align: "left" as const,
      render: (dojo: Dojo) => (
        <span className="font-semibold">{dojo.dojoName}</span>
      ),
    },

    {
      header: "Lokasi",
      align: "left" as const,
      render: (dojo: Dojo) => dojo.location || "-",
    },

    {
      header: "Karateka",
      render: (dojo: Dojo) => dojo.totalMembers ?? 0,
    },

    {
      header: "Status",
      render: (dojo: Dojo) => (
        <Badge variant={dojo.dojoStatus === "ACTIVE" ? "success" : "danger"}>
          {getStatusLabel(dojo.dojoStatus)}
        </Badge>
      ),
    },

    {
      header: "Action",
      render: (dojo: Dojo) => (
        <div className="flex items-center justify-center gap-2">
          <Button
            size="sm"
            onClick={() => navigate(`/pusat/dojo/${dojo.dojoId}`)}
            variant={dojo.dojoStatus === "ACTIVE" ? "primary" : "secondary"}
          >
            Detail
          </Button>

          <Button
            size="sm"
            variant={dojo.dojoStatus === "ACTIVE" ? "danger" : "success"}
            onClick={() => handleOpenStatusDialog(dojo)}
          >
            {dojo.dojoStatus === "ACTIVE" ? "Nonaktifkan" : "Aktifkan"}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <Table
        data={dojos}
        columns={columns}
        keyExtractor={(dojo) => dojo.dojoId}
      />

      <ConfirmDialog
        open={openDialog}
        title={
          selectedDojo?.dojoStatus === "ACTIVE"
            ? "Nonaktifkan Dojo"
            : "Aktifkan Dojo"
        }
        description={
          selectedDojo?.dojoStatus === "ACTIVE"
            ? `Apakah yakin ingin menonaktifkan ${selectedDojo?.dojoName}?`
            : `Apakah yakin ingin mengaktifkan ${selectedDojo?.dojoName}?`
        }
        confirmText={
          selectedDojo?.dojoStatus === "ACTIVE" ? "Nonaktifkan" : "Aktifkan"
        }
        cancelText="Batal"
        danger={selectedDojo?.dojoStatus === "ACTIVE"}
        onConfirm={handleToggleStatus}
        onCancel={() => {
          setOpenDialog(false);
          setSelectedDojo(null);
        }}
      />
    </>
  );
}
