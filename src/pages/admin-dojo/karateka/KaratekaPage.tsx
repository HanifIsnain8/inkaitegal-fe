import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import type { Karateka } from "@/types/karateka";
import { Button } from "@/components/ui/Button";
import { getKaratekaByDojoId } from "@/services/karatekaService";
import KaratekaTable from "@/components/karateka/KaratekaTable";

export default function KaratekaPage() {
  const { user } = useAuth();
  const [karateka, setKarateka] = useState<Karateka[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchKarateka = async () => {
    try {
      const response = await getKaratekaByDojoId(user?.dojoId!);

      setKarateka(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKarateka();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Anggota</h1>

          <p className="text-sm text-gray-500">Kelola anggota dojo.</p>
        </div>

        <Button className="px-4 py-2">
          <Link to="/dojo/anggota/create">Tambah Anggota</Link>
        </Button>
      </div>

      <KaratekaTable
        karateka={karateka}
        loading={loading}
        onRefresh={fetchKarateka}
      />
    </div>
  );
}
