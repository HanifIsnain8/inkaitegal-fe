import { Link } from "react-router-dom";
import Table from "@/components/ui/Table";
import type { Dojo } from "@/types/dojo";

interface Props {
  dojos: Dojo[];
  loading: boolean;
  currentPage?: number;
  limit?: number;
}

export default function DojoTable({
  dojos,
  loading,
  currentPage = 1,
  limit = 10,
}: Props) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-gray-500">
        Memuat dojo...
      </div>
    );
  }

  if (dojos.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-gray-500">
        Belum ada dojo.
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      render: (_: Dojo, index: number) => (
        <span className="text-sm font-medium text-gray-700">
          {(currentPage - 1) * limit + index + 1}
        </span>
      ),
    },

    {
      header: "Nama Dojo",
      align: "left" as const,
      render: (dojo: Dojo) => (
        <span className="font-semibold text-gray-950">{dojo.dojoName}</span>
      ),
    },

    {
      header: "Lokasi",
      align: "left" as const,
      render: (dojo: Dojo) => (
        <span className="text-sm text-gray-700">{dojo.location}</span>
      ),
    },

    {
      header: "Anggota",
      render: (dojo: Dojo) => (
        <span className="text-sm text-gray-700">
          {dojo.totalMembers || "0"}
        </span>
      ),
    },

    {
      header: "Action",
      render: (dojo: Dojo) => (
        <div className="flex items-center justify-center">
          <Link
            to={`/pusat/dojo/${dojo.dojoId}`}
            className="inline-flex items-center justify-center px-4 h-9 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            Detail
          </Link>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Table
        data={dojos}
        columns={columns}
        keyExtractor={(dojo) => dojo.dojoId}
      />
    </div>
  );
}
