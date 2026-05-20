import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import NewsCard from "@/components/news/NewsCard";

const articles = [
  {
    id: 1,
    title: "Kejuaraan Karate Nasional 2026",
    description: "INKAI Tegal berhasil meraih berbagai medali emas.",
    date: "18 Mei 2026",
    author: "Admin INKAI",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
  },
  {
    id: 2,
    title: "Ujian Kenaikan Tingkat Semester Ganjil",
    description: "Ratusan karateka mengikuti UKT dengan tertib.",
    date: "10 Mei 2026",
    author: "Admin INKAI",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
  },
  {
    id: 3,
    title: "Latihan Bersama Sabuk Hitam",
    description: "Penyamaan teknik dan penguatan karakter karateka.",
    date: "02 Mei 2026",
    author: "Admin INKAI",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
  },
  {
    id: 4,
    title: "Gashuku Nasional INKAI",
    description: "Pelatihan nasional diikuti dojo dari seluruh Indonesia.",
    date: "25 April 2026",
    author: "Admin INKAI",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
  },
  {
    id: 5,
    title: "Seminar Kepelatihan Karate",
    description: "Meningkatkan kualitas pelatih dojo daerah.",
    date: "20 April 2026",
    author: "Admin INKAI",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
  },
  {
    id: 6,
    title: "INKAI Tegal Raih Juara Umum",
    description: "Prestasi membanggakan pada kejuaraan provinsi.",
    date: "15 April 2026",
    author: "Admin INKAI",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
  },
];

const ITEMS_PER_PAGE = 6;

export default function NewsListPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(articles.length / ITEMS_PER_PAGE);

  const currentArticles = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;

    return articles.slice(startIndex, endIndex);
  }, [currentPage]);

  return (
    <section className="min-h-screen py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-gray-950 tracking-tight">
            Semua Berita
          </h1>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Informasi terbaru mengenai kegiatan, prestasi, dan agenda INKAI Kota
            Tegal.
          </p>

          <div className="w-20 h-1 bg-red-600 rounded-full mx-auto mt-6"></div>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentArticles.map((article) => (
            <NewsCard key={article.id} {...article} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-16">
          {/* Prev */}
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="w-11 h-11 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition disabled:opacity-40 disabled:pointer-events-none"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Numbers */}
          {[...Array(totalPages)].map((_, index) => {
            const page = index + 1;

            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-11 h-11 rounded-xl text-sm font-bold transition ${
                  currentPage === page
                    ? "bg-red-600 text-white shadow-lg shadow-red-600/20"
                    : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            );
          })}

          {/* Next */}
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="w-11 h-11 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition disabled:opacity-40 disabled:pointer-events-none"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
