import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Users, CalendarDays, ArrowLeft } from "lucide-react";
import NewsCard from "@/components/news/NewsCard";
import Pagination from "@/components/ui/Pagination";
import { getDojoById } from "@/services/dojoService";
import type { Dojo } from "@/types/dojo";
import type { News } from "@/types/news";
import { getAllNews, } from "@/services/newsService";
import type { PaginationData } from "@/types/pagination";

export default function DojoDetailPage() {
  const { id } = useParams();
  const [dojo, setDojo] = useState<Dojo | null>(null);
  const [dojoNews, setDojoNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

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
    <section className="min-h-screen py-24 bg-gray-100">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back */}
        <Link
          to="/dojo"
          className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors mb-10 group"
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
            <div className="absolute top-0 left-0 w-full h-1 bg-blue-600"></div>

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              {/* Left */}
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100 mb-5">
                  <MapPin size={12} className="text-blue-500" />

                  {dojo.location}
                </span>

                <h1 className="text-4xl font-black text-gray-950 tracking-tight">
                  {dojo.dojoName}
                </h1>
              </div>

              {/* Members */}
              <div className="bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 min-w-[220px]">
                <p className="text-xs uppercase tracking-widest text-gray-500 font-black mb-1">
                  Total Anggota
                </p>

                <h2 className="text-4xl font-black text-gray-950">
                  {dojo.totalMembers !== null ? dojo.totalMembers : "-"}
                </h2>

                <p className="text-sm text-gray-500 mt-1">Karateka Aktif</p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="p-8 grid md:grid-cols-2 gap-6">
            {/* Training */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <CalendarDays size={22} />
                </div>

                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
                    Informasi Latihan
                  </p>

                  <h3 className="text-lg font-bold text-gray-950">
                    {dojo.trainingInfo || "-"}
                  </h3>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Users size={22} />
                </div>

                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
                    Pelatih Utama
                  </p>

                  <h3 className="text-lg font-bold text-gray-950">
                    Master Dojo
                  </h3>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Button */}
          <div className="px-8 pb-2">
            <a
              href={`https://wa.me/${dojo.numberPhone?.replace(/^0/, "62")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl font-semibold transition-colors"
            >
              Hubungi Dojo
            </a>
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
              {dojoNews.length === 0 ? (
                <div className="text-center text-gray-500 py-10">
                  Belum ada berita dojo.
                </div>
              ) : (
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
              )}

              {/* Pagination */}
              <Pagination
                currentPage={pagination?.page ?? 1}
                totalPages={pagination?.totalPages ?? 1}
                onPageChange={setPage}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
