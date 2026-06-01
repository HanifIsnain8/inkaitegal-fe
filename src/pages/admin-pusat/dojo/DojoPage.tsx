import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import DojoTable from "@/components/dojo/DojoTable";
import { getAllDojo } from "@/services/dojoService";
import type { Dojo } from "@/types/dojo";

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

        <Link
          to="/pusat/dojo/create"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl font-semibold transition-colors"
        >
          <Plus size={18} />
          Tambah Dojo
        </Link>
      </div>

      {/* Table */}
      <DojoTable dojos={dojos} loading={loading} />
    </div>
  );
}
