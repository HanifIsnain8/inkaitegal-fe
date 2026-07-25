import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  ArrowLeft,
  Phone,
  MessageCircle,
  Users,
} from "lucide-react";
import NewsCard from "@/components/news/NewsCard";
import Pagination from "@/components/ui/Pagination";
import { getDojoById } from "@/services/dojoService";
import type { Dojo } from "@/types/dojo";
import type { News } from "@/types/news";
import { getAllNews } from "@/services/newsService";
import type { PaginationData } from "@/types/pagination";

export default function DojoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [dojo, setDojo] = useState<Dojo | null>(null);
  const [dojoNews, setDojoNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);
  const whatsappNumber = dojo?.numberPhone
    ? dojo.numberPhone.replace(/^0/, "62").replace(/[^0-9]/g, "")
    : "";

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const dojoResponse = await getDojoById(id!);
        const newsResponse = await getAllNews(
          page,
          2,
          undefined,
          undefined,
          id,
        );

        setDojo(dojoResponse);
        setDojoNews(newsResponse.data.items);
        setPagination(newsResponse.data.pagination);
      } catch (error) {
        console.error("Gagal mengambil data dojo:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id, page]);

  // Handler untuk kembali ke halaman sebelumnya
  const handleBack = () => {
    if (location.key !== "default") {
      navigate(-1);
    } else {
      navigate("/dojo"); // Fallback jika dibuka langsung dari URL
    }
  };

  if (loading) {
    return (
      <section className="min-h-screen py-24 bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Memuat dojo...</p>
      </section>
    );
  }

  if (!dojo) {
    return (
      <section className="min-h-screen py-24 bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Dojo tidak ditemukan.</p>
      </section>
    );
  }

  return (
    <section className="min-h-screen py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Back Button */}
        <button
          onClick={handleBack}
          type="button"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors mb-6 group cursor-pointer"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform duration-200"
          />
          Kembali
        </button>

        {/* Main Card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          {/* HEADER SECTION */}
          <div className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 px-8 py-10 sm:px-10">
            {/* Decoration */}
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -left-20 -bottom-20 h-56 w-56 rounded-full bg-cyan-300/20 blur-3xl" />

            <div className="relative flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
              {/* Left */}
              <div className="flex-1">
                {/* Status */}
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold backdrop-blur-md border ${
                    dojo.dojoStatus === "ACTIVE"
                      ? "bg-green-500/20 text-green-100 border-green-300/30"
                      : "bg-red-500/20 text-red-100 border-red-300/30"
                  }`}
                >
                  <span
                    className={`mr-2 h-2 w-2 rounded-full ${
                      dojo.dojoStatus === "ACTIVE"
                        ? "bg-green-300"
                        : "bg-red-300"
                    }`}
                  />

                  {dojo.dojoStatus === "ACTIVE"
                    ? "Dojo Aktif"
                    : "Dojo Tidak Aktif"}
                </span>

                {/* Title */}
                <h1 className="mt-4 text-4xl lg:text-5xl font-black text-white leading-tight">
                  {dojo.dojoName}
                </h1>

                {/* Description */}
                {dojo.description && (
                  <p className="mt-4 max-w-3xl text-blue-50 leading-7">
                    {dojo.description || "-"}
                  </p>
                )}

                {/* Location */}
                <div className="mt-6 flex items-center gap-2 text-blue-100">
                  <MapPin size={18} />

                  <span>{dojo.location || "-"}</span>
                </div>
              </div>

              {/* Right */}
              <div className="lg:min-w-[260px] rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                    <Users className="text-white" size={22} />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-widest text-blue-100 font-bold">
                      Total Karateka
                    </p>

                    <h2 className="text-4xl font-black text-white">
                      {dojo.totalMembers ?? 0}
                    </h2>
                  </div>
                </div>

                <div className="mt-6 h-px bg-white/10" />

                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CalendarDays size={18} className="text-cyan-200 mt-0.5" />

                    <div>
                      <p className="text-xs uppercase tracking-widest text-blue-100 font-bold">
                        Jadwal Latihan
                      </p>

                      <p className="text-sm text-white mt-1">
                        {dojo.trainingInfo || "-"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone size={18} className="text-cyan-200 mt-0.5" />

                    <div>
                      <p className="text-xs uppercase tracking-widest text-blue-100 font-bold">
                        Kontak
                      </p>

                      <p className="text-sm text-white mt-1">
                        {dojo.numberPhone || "-"}
                      </p>
                    </div>
                  </div>

                  {dojo.numberPhone && (
                    <a
                      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                        `Halo, saya ingin bertanya mengenai ${dojo.dojoName}.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 text-white hover:bg-green-500 px-4 py-3 text-sm font-bold transition"
                    >
                      <MessageCircle size={18} />
                      Hubungi via WhatsApp
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* NEWS SECTION  */}
          <div className="p-8 sm:p-10">
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
                  Berita
                </span>

                <h2 className="mt-2 text-3xl font-black text-gray-950">
                  Berita Terbaru Dojo
                </h2>

                <p className="mt-2 text-gray-500 max-w-xl">
                  Ikuti informasi, kegiatan, dan pengumuman terbaru dari{" "}
                  <span className="font-semibold text-gray-700">
                    {dojo.dojoName}
                  </span>
                  .
                </p>
              </div>

              {pagination && pagination.totalItems > 0 && (
                <div className="text-sm text-gray-500">
                  Total Berita{" "}
                  <span className="font-bold text-gray-900">
                    {pagination.totalItems}
                  </span>
                </div>
              )}
            </div>

            {/* Divider */}
            <div className="h-px bg-gray-100 mb-8" />

            {/* News */}
            {dojoNews.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-200 bg-gray-50 py-16">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-5">
                  <CalendarDays className="text-blue-600" size={28} />
                </div>

                <h3 className="text-lg font-bold text-gray-900">
                  Belum Ada Berita
                </h3>

                <p className="mt-2 text-center text-gray-500 max-w-sm">
                  Saat ini dojo belum membagikan informasi ataupun kegiatan
                  terbaru.
                </p>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 gap-6">
                  {dojoNews.map((news) => (
                    <NewsCard
                      key={news.newsId}
                      newsId={news.newsId}
                      title={news.title}
                      description={news.content}
                      date={new Date(news.createdAt).toLocaleDateString(
                        "id-ID",
                        {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        },
                      )}
                      image={news.imageUrl}
                      author={news.author.name}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {pagination && pagination.totalPages > 1 && (
                  <div className="mt-10 pt-8 border-t border-gray-100">
                    <Pagination
                      currentPage={pagination.page}
                      totalPages={pagination.totalPages}
                      onPageChange={setPage}
                      totalItems={pagination.totalItems}
                      itemsPerPage={pagination.limit}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
