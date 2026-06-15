import { useState } from "react";
import { toast } from "sonner";
import Table from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { resetPassword } from "@/services/userService";
import type { User } from "@/types/user";

interface Props {
  users: User[];
  loading: boolean;
  currentPage?: number;
  limit?: number;
}

export default function UserTable({
  users,
  loading,
  currentPage = 1,
  limit = 10,
}: Props) {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
        Memuat admin dojo...
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center">
        <h3 className="font-semibold text-gray-700">Belum ada admin dojo</h3>
      </div>
    );
  }

  const handleOpenDialog = (user: User) => {
    setSelectedUser(user);
    setOpenDialog(true);
  };

  const handleResetPassword = async () => {
    if (!selectedUser) return;

    try {
      const response = await resetPassword(selectedUser.userId);

      toast.success("Berhasil", {
        description: response.message,
      });

      setOpenDialog(false);
      setSelectedUser(null);
    } catch (error: any) {
      toast.error("Gagal", {
        description: error.response?.data?.message || "Gagal mereset password",
      });
    }
  };

  const columns = [
    {
      header: "No",
      render: (_: User, index: number) => (currentPage - 1) * limit + index + 1,
    },

    {
      header: "Nama",
      align: "left" as const,
      render: (item: User) => item.name,
    },

    {
      header: "Username",
      align: "left" as const,
      render: (item: User) => item.username,
    },

    {
      header: "Dojo",
      align: "left" as const,
      render: (item: User) => item.dojo?.dojoName || "-",
    },

    {
      header: "Action",
      render: (item: User) => (
        <Button variant="danger" onClick={() => handleOpenDialog(item)}>
          Reset Password
        </Button>
      ),
    },
  ];

  return (
    <>
      <div>
        <Table
          data={users}
          columns={columns}
          keyExtractor={(item) => item.userId}
        />

        <ConfirmDialog
          open={openDialog}
          title="Reset Password"
          description={`Yakin ingin mereset password akun ${selectedUser?.username}?`}
          confirmText="Reset Password"
          cancelText="Batal"
          danger
          onConfirm={handleResetPassword}
          onCancel={() => {
            setOpenDialog(false);
            setSelectedUser(null);
          }}
        />
      </div>
    </>
  );
}
