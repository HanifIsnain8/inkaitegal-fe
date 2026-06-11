import UserTable from "@/components/user/UserTable";
import { getAllUser } from "@/services/userService";
import type { User } from "@/types/user";
import { useEffect, useState } from "react";

export default function UserPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await getAllUser();

        setUsers(response.data);
      } catch (error) {
        console.error("Gagal mengambil berita:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">User</h1>

          <p className="text-sm text-gray-500">Kelola user.</p>
        </div>
      </div>

      <UserTable users={users} loading={loading} />
    </div>
  );
}
