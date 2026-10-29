import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Pagination from "@/components/ui/Pagination";
import { getAllDojo } from "@/services/dojoService";
import DojoCard from "@/components/dojo/DojoCard";
import type { Dojo } from "@/types/dojo";
import type { PaginationData } from "@/types/pagination";

export default function DojoListPage() {
  const [dojos, setDojos] = useState<Dojo[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  const fetchDojos = async () => {
    try {
      const response = await getAllDojo(page, 6, "ACTIVE");

      setDojos(response.data.items);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error("Gagal mengambil dojo:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDojos();
  }, [page]);

  return (
    <section id="dojo" className="min-h-screen py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Back */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors mb-10 group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Kembali
        </Link>

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-blue-600"></div>

            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Dojo INKAI
            </span>

            <div className="w-10 h-[2px] bg-blue-600"></div>
          </div>

          <h1 className="text-5xl font-black text-gray-950 tracking-tight">
            Daftar Dojo INKAI
          </h1>

          <p className="mt-5 text-gray-600 leading-relaxed">
            Dojo-dojo resmi INKAI Kota Tegal yang menjadi pusat pembinaan
            karateka dari berbagai usia dan tingkatan.
          </p>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center text-gray-500">Memuat dojo...</div>
        ) : (
          <>
            {/* Empty State */}
            {dojos.length === 0 ? (
              <div className="text-center text-gray-500">
                Dojo belum tersedia.
              </div>
            ) : (
              <>
                {/* Dojo Grid */}
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                  {dojos.map((dojo) => (
                    <DojoCard
                      key={dojo.dojoId}
                      id={dojo.dojoId}
                      name={dojo.dojoName}
                      location={dojo.address || ""}
                      totalMembers={dojo.totalMembers}
                      trainingInfo={dojo.trainingInfo?.join(", ") || ""}
                      dojoStatus={dojo.dojoStatus}
                    />
                  ))}
                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={pagination?.page ?? 1}
                  totalPages={pagination?.totalPages ?? 1}
                  onPageChange={setPage}
                  totalItems={pagination?.totalItems ?? 0}
                  itemsPerPage={pagination?.limit ?? 0}
                />
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
