import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import DojoTable from "@/components/dojo/DojoTable";
import { getAllDojo } from "@/services/dojoService";
import type { Dojo } from "@/types/dojo";
import { Button } from "@/components/ui/Button";

export default function DojoPage() {
  const [dojos, setDojos] = useState<Dojo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDojos = async () => {
      try {
        const response = await getAllDojo();

        setDojos(response.data);
      } catch (error) {
        console.error("Gagal mengambil dojo:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDojos();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dojo</h1>

          <p className="text-sm text-gray-500">Kelola Data</p>
        </div>

        <Button className="px-4 py-2">
          <Link to="/pusat/dojo/create">Tambah Dojo</Link>
        </Button>
      </div>

      {/* Table */}
      <DojoTable dojos={dojos} loading={loading} />
    </div>
  );
}
