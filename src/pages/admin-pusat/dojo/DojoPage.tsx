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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-gray-950">Dojo</h1>

          <p className="text-gray-500 mt-1">Kelola data dojo.</p>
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
