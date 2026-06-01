import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Pagination from "@/components/ui/Pagination";
import { getAllDojo } from "@/services/dojoService";
import DojoCard from "@/components/dojo/DojoCard";
import type { Dojo } from "@/types/dojo";

const ITEMS_PER_PAGE = 6;

export default function DojoListPage() {
  const [dojos, setDojos] = useState<Dojo[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch dojo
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

  // Pagination
  const totalPages = Math.ceil(dojos.length / ITEMS_PER_PAGE);

  const currentDojos = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    const endIndex = startIndex + ITEMS_PER_PAGE;

    return dojos.slice(startIndex, endIndex);
  }, [currentPage, dojos]);

  return (
    <section id="dojo" className="min-h-screen py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Back */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-red-600 transition-colors mb-10 group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Kembali
        </Link>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-gray-950 tracking-tight">
            Semua Dojo
          </h1>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Daftar dojo aktif INKAI Kota Tegal beserta informasi dojo.
          </p>

          <div className="w-20 h-1 bg-red-600 rounded-full mx-auto mt-6"></div>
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
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {currentDojos.map((dojo) => (
                    <DojoCard
                      key={dojo.dojoId}
                      id={dojo.dojoId}
                      name={dojo.dojoName}
                      location={dojo.location}
                      totalMembers={dojo.totalMembers}
                      trainingInfo={dojo.trainingInfo}
                    />
                  ))}
                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
