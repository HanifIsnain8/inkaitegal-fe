import { useState } from "react";
import { useParams, Link } from "react-router-dom";

import {
  MapPin,
  Users,
  CalendarDays,
  ArrowLeft,
} from "lucide-react";
import NewsCard from "@/components/news/NewsCard";
import Pagination from "@/components/ui/Pagination";

export default function DojoDetailPage() {
  const { id } = useParams();

  const dojo = {
    id,
    name: "Dojo GOR Tegal Selatan",
    location: "Tegal Selatan",
    members: 120,
    schedule: "Senin, Rabu, Jumat",
    time: "19:00 - 21:00",
    trainer: "Sensei Ahmad Fauzi",
  };

  const dojoNews = [
    {
      id: 1,
      title: "Dojo GOR Tegal Selatan Raih Juara Umum Kejurkot 2026",
      description:
        "Karateka dojo berhasil membawa pulang berbagai medali dalam kejuaraan tingkat kota.",
      date: "18 Mei 2026",
      author: "Dojo GOR Tegal",
      image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
    },
    {
      id: 2,
      title: "Latihan Bersama Antar Dojo Se-Kota Tegal",
      description:
        "Kegiatan latihan bersama untuk meningkatkan teknik dan kekompakan karateka.",
      date: "12 Mei 2026",
      author: "Dojo GOR Tegal",
      image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
    },
    {
      id: 3,
      title: "Ujian Kenaikan Tingkat Karateka Junior",
      description:
        "Puluhan karateka junior mengikuti ujian kenaikan tingkat semester ini.",
      date: "05 Mei 2026",
      author: "Dojo GOR Tegal",
      image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
    },
    {
      id: 4,
      title: "Seminar Teknik Kumite Nasional",
      description:
        "Pelatih dan karateka mengikuti seminar teknik kumite modern.",
      date: "28 April 2026",
      author: "Dojo GOR Tegal",
      image: "https://images.unsplash.com/photo-1555597673-b21d5c935865",
    },
  ];

  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 2;

  const totalPages = Math.ceil(dojoNews.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  const currentNews = dojoNews.slice(startIndex, endIndex);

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

        {/* Main Card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          {/* Header */}
          <div className="relative px-8 py-10 border-b border-gray-100">
            <div className="absolute top-0 left-0 w-full h-1 bg-red-600"></div>

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              {/* Left */}
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100 mb-5">
                  <MapPin size={12} className="text-red-500" />

                  {dojo.location}
                </span>

                <h1 className="text-4xl font-black text-gray-950 tracking-tight">
                  {dojo.name}
                </h1>
              </div>

              {/* Members */}
              <div className="bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 min-w-[220px]">
                <p className="text-xs uppercase tracking-widest text-gray-400 font-black mb-1">
                  Total Anggota
                </p>

                <h2 className="text-4xl font-black text-gray-950">
                  {dojo.members}
                </h2>

                <p className="text-sm text-gray-500 mt-1">Karateka Aktif</p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="p-8 grid md:grid-cols-2 gap-6">
            {/* Schedule */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <CalendarDays size={22} />
                </div>

                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
                    Jadwal Latihan
                  </p>

                  <h3 className="text-lg font-bold text-gray-950">
                    {dojo.schedule}
                  </h3>

                  <p className="text-red-600 font-semibold mt-1">
                    {dojo.time} WIB
                  </p>
                </div>
              </div>
            </div>

            {/* Trainer */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <Users size={22} />
                </div>

                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
                    Pelatih Utama
                  </p>

                  <h3 className="text-lg font-bold text-gray-950">
                    {dojo.trainer}
                  </h3>

                  <p className="text-gray-500 mt-1 text-sm">
                    Pelatih Bersertifikat Nasional
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Button */}
          <div className="px-8 pb-2">
            <button className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-2xl font-semibold transition-colors">
              Hubungi Dojo
            </button>
          </div>

          {/* News */}
          <div className="px-8 pb-8">
            <div className="pt-8">
              <div className="mb-8">
                <h2 className="text-2xl font-black text-gray-950">
                  Berita Dojo
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Informasi dan kegiatan terbaru dojo.
                </p>
              </div>

              {/* News Cards */}
              <div className="grid md:grid-cols-2 gap-6">
                {currentNews.map((news) => (
                  <NewsCard key={news.id} {...news} />
                ))}
              </div>

              {/* Pagination */}
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
