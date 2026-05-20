import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import DojoCard from "@/components/landing/DojoCard";
import Pagination from "@/components/ui/Pagination";

const dojos = [
  {
    id: 1,
    name: "Dojo GOR Tegal Selatan",
    location: "Tegal Selatan",
    members: 120,
    schedule: "Senin, Rabu, Jumat",
    time: "19:00 - 21:00",
  },
  {
    id: 2,
    name: "Dojo Adiwerna",
    location: "Adiwerna",
    members: 85,
    schedule: "Selasa & Kamis",
    time: "18:30 - 20:30",
  },
  {
    id: 3,
    name: "Dojo Slawi",
    location: "Slawi",
    members: 96,
    schedule: "Senin, Kamis, Sabtu",
    time: "19:00 - 21:00",
  },
  {
    id: 4,
    name: "Dojo Margadana",
    location: "Margadana",
    members: 74,
    schedule: "Selasa, Jumat",
    time: "18:00 - 20:00",
  },
  {
    id: 5,
    name: "Dojo Dukuhturi",
    location: "Dukuhturi",
    members: 65,
    schedule: "Rabu & Sabtu",
    time: "19:00 - 21:00",
  },
  {
    id: 6,
    name: "Dojo Talang",
    location: "Talang",
    members: 58,
    schedule: "Senin & Kamis",
    time: "18:30 - 20:30",
  },
];

const ITEMS_PER_PAGE = 6;

export default function DojoListPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(dojos.length / ITEMS_PER_PAGE);

  const currentDojos = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;

    return dojos.slice(startIndex, endIndex);
  }, [currentPage]);

  return (
    <section className="min-h-screen py-24 bg-gray-50">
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
            Daftar dojo aktif INKAI Kota Tegal beserta jadwal latihan
            dan informasi dojo.
          </p>

          <div className="w-20 h-1 bg-red-600 rounded-full mx-auto mt-6"></div>
        </div>

        {/* Dojo Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentDojos.map((dojo) => (
            <DojoCard key={dojo.id} {...dojo} />
          ))}
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </section>
  );
}