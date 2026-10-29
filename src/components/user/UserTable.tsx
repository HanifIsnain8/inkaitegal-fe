import { useState } from "react";
import { toast } from "sonner";
import Table from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import ResetUserPasswordModal from "@/components/user/ResetUserPasswordModal";
import type { User } from "@/types/user";
import { resetUserPassword } from "@/services/userService";
import { getRoleLabel } from "@/utils/karateka";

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
  const [openModal, setOpenModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const handleOpenModal = (user: User) => {
    setSelectedUser(user);
    setOpenModal(true);
  };

  const handleResetPassword = async (newPassword: string) => {
    if (!selectedUser) return;

    try {
      const response = await resetUserPassword(selectedUser.userId, {
        newPassword,
      });

      toast.success("Berhasil", {
        description: response.message,
      });

      setOpenModal(false);
      setSelectedUser(null);
    } catch (error: any) {
      toast.error("Gagal", {
        description: error.response?.data?.message ?? "Gagal mereset password",
      });

      throw error;
    }
  };

  const columns = [
    {
      header: "No",
      render: (_: User, index: number) => (currentPage - 1) * limit + index + 1,
    },
    {
      header: "Username",
      align: "left" as const,
      render: (item: User) => item.username,
    },
    {
      header: "Email",
      align: "left" as const,
      render: (item: User) => item.email,
    },
    {
      header: "Role",
      render: (item: User) => getRoleLabel(item.role),
    },
    {
      header: "Dojo",
      align: "left" as const,
      render: (item: User) => item.dojo?.dojoName || "-",
    },
    {
      header: "Karateka",
      align: "left" as const,
      render: (item: User) => item.karateka?.name || "-",
    },
    {
      header: "Action",
      render: (item: User) => (
        <Button
          size="sm"
          variant="danger"
          onClick={() => handleOpenModal(item)}
        >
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
          loading={loading}
          keyExtractor={(item) => item.userId}
        />

        <ResetUserPasswordModal
          open={openModal}
          username={selectedUser?.username}
          onClose={() => {
            setOpenModal(false);
            setSelectedUser(null);
          }}
          onSubmit={handleResetPassword}
        />
      </div>
    </>
  );
}
