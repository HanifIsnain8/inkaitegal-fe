import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Table from "@/components/ui/Table";
import Badge from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import BeltBadge from "@/components/ui/BeltBadge";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { getRoleLabel, getStatusLabel } from "@/utils/karateka";
import GenderBadge from "@/components/ui/GenderBadge";
import { updateKaratekaStatus } from "@/services/karatekaService";
import type { Karateka } from "@/types/karateka";
import { getRoutePrefix } from "@/lib/route";
import { useAuth } from "@/context/AuthContext";

interface Props {
  karateka: Karateka[];
  loading: boolean;
  currentPage?: number;
  limit?: number;
  onDeleted?: () => Promise<void>;
  onRefresh?: () => Promise<void>;
  readOnly?: boolean;
}

export default function KaratekaTable({
  karateka,
  loading,
  currentPage = 1,
  limit = 10,
  onDeleted,
  onRefresh,
  readOnly,
}: Props) {
  const navigate = useNavigate();

  const { user } = useAuth();
  const routePrefix = getRoutePrefix(user?.role);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedKarateka, setSelectedKarateka] = useState<Karateka | null>(
    null,
  );

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
        Memuat anggota...
      </div>
    );
  }

  const handleToggleStatus = async () => {
    if (!selectedKarateka) return;

    try {
      await updateKaratekaStatus(
        selectedKarateka.karatekaId,
        selectedKarateka.status === "ACTIVE" ? "INACTIVE" : "ACTIVE",
      );

      await onRefresh?.();

      setOpenDialog(false);
      setSelectedKarateka(null);
    } catch (error) {
      console.error(error);
    }
  };

  const handleOpenStatusDialog = (item: Karateka) => {
    setSelectedKarateka(item);
    setOpenDialog(true);
  };

  if (karateka.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center">
        <h3 className="font-semibold text-gray-700">Belum ada anggota</h3>
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      render: (_: Karateka, index: number) =>
        (currentPage - 1) * limit + index + 1,
    },

    {
      header: "Nama",
      align: "left" as const,
      render: (item: Karateka) => (
        <span className="font-semibold">{item.name}</span>
      ),
    },

    {
      header: "Jenis Kelamin",
      render: (item: Karateka) => <GenderBadge gender={item.gender} />,
    },

    {
      header: "Sabuk",
      render: (item: Karateka) => <BeltBadge belt={item.belt} />,
    },

    {
      header: "Role",
      render: (item: Karateka) => (
        <Badge variant={item.role === "MEMBER" ? "info" : "success"}>
          {getRoleLabel(item.role)}
        </Badge>
      ),
    },

    {
      header: "Status",
      render: (item: Karateka) => (
        <Badge variant={item.status === "ACTIVE" ? "success" : "danger"}>
          {getStatusLabel(item.status)}
        </Badge>
      ),
    },

    {
      header: "Action",
      render: (item: Karateka) => (
        <div className="flex items-center justify-center gap-2">
          <Button
            size="sm"
            onClick={() =>
              navigate(`${routePrefix}/anggota/${item.karatekaId}`)
            }
          >
            Detail
          </Button>

          {!readOnly && (
            <>
              <Button
                size="sm"
                variant="edit"
                onClick={() =>
                  navigate(`/dojo/anggota/edit/${item.karatekaId}`)
                }
              >
                Edit
              </Button>

              <Button
                size="sm"
                variant={item.status === "ACTIVE" ? "danger" : "success"}
                onClick={() => handleOpenStatusDialog(item)}
              >
                {item.status === "ACTIVE" ? "Nonaktifkan" : "Aktifkan"}
              </Button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <Table
        data={karateka}
        columns={columns}
        keyExtractor={(item) => item.karatekaId}
      />

      {!readOnly && (
        <ConfirmDialog
          open={openDialog}
          title={
            selectedKarateka?.status === "ACTIVE"
              ? "Nonaktifkan Anggota"
              : "Aktifkan Anggota"
          }
          description={
            selectedKarateka?.status === "ACTIVE"
              ? `Apakah yakin ingin menonaktifkan ${selectedKarateka?.name}?`
              : `Apakah yakin ingin mengaktifkan ${selectedKarateka?.name}?`
          }
          confirmText={
            selectedKarateka?.status === "ACTIVE" ? "Nonaktifkan" : "Aktifkan"
          }
          cancelText="Batal"
          danger={selectedKarateka?.status === "ACTIVE"}
          onConfirm={handleToggleStatus}
          onCancel={() => {
            setOpenDialog(false);
            setSelectedKarateka(null);
          }}
        />
      )}
    </div>
  );
}
