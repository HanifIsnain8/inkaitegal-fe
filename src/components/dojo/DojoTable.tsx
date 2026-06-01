import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Pagination from "@/components/ui/Pagination";
import Table from "@/components/ui/Table";
import type { Dojo } from "@/types/dojo";

interface Props {
  dojos: Dojo[];
  loading: boolean;
}

const ITEMS_PER_PAGE = 5;

export default function DojoTable({ dojos, loading }: Props) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(dojos.length / ITEMS_PER_PAGE);

  const currentDojos = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    const endIndex = startIndex + ITEMS_PER_PAGE;

    return dojos.slice(startIndex, endIndex);
  }, [currentPage, dojos]);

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
        <span className="text-sm text-gray-700">
          {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
        </span>
      ),
    },

    {
      header: "Nama Dojo",
      render: (dojo: Dojo) => (
        <span className="font-semibold text-gray-950">{dojo.dojoName}</span>
      ),
    },

    {
      header: "Lokasi",
      render: (dojo: Dojo) => (
        <span className="text-sm text-gray-700">{dojo.location}</span>
      ),
    },

    {
      header: "No HP",
      render: (dojo: Dojo) => (
        <span className="text-sm text-gray-700">{dojo.numberPhone}</span>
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
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <Table
        data={currentDojos}
        columns={columns}
        keyExtractor={(dojo) => dojo.dojoId}
      />

      {/* Pagination */}
      <div className="p-6 border-t border-gray-100">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
