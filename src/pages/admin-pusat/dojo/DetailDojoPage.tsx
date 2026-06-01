import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, Phone, Users, Newspaper, CalendarDays } from "lucide-react";
import Table from "@/components/ui/Table";
import Pagination from "@/components/ui/Pagination";
import NewsCard from "@/components/news/NewsCard";
import type { Dojo } from "@/types/dojo";
import type { News } from "@/types/news";
import { getDojoById } from "@/services/dojoService";
import { getNewsByDojoId } from "@/services/newsService";

export default function DetailDojoPage() {
  const { id } = useParams();
  const [dojo, setDojo] = useState<Dojo | null>(null);
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // Active Tab
  // =========================
  const [activeTab, setActiveTab] = useState<"anggota" | "berita">("anggota");

  // =========================
  // Member Pagination
  // =========================
  const [memberPage, setMemberPage] = useState(1);

  const MEMBERS_PER_PAGE = 10;

  // =========================
  // News Pagination
  // =========================
  const [newsPage, setNewsPage] = useState(1);

  const NEWS_PER_PAGE = 4;

  // =========================
  // Dummy Members
  // =========================
  const dummyMembers = [
    {
      id: 1,
      name: "Ahmad Fauzi",
      belt: "Sabuk Hitam",
      role: "Pelatih",
    },

    {
      id: 2,
      name: "Rina Putri",
      belt: "Sabuk Coklat",
      role: "Murid",
    },

    {
      id: 3,
      name: "Dimas Saputra",
      belt: "Sabuk Hijau",
      role: "Murid",
    },

    {
      id: 4,
      name: "Yoga Pratama",
      belt: "Sabuk Hitam",
      role: "Pelatih",
    },

    {
      id: 5,
      name: "Raka Aditya",
      belt: "Sabuk Kuning",
      role: "Murid",
    },

    {
      id: 6,
      name: "Naufal Ramadhan",
      belt: "Sabuk Biru",
      role: "Murid",
    },

    {
      id: 7,
      name: "Dewi Lestari",
      belt: "Sabuk Hijau",
      role: "Murid",
    },
  ];

  // =========================
  // Member Pagination Logic
  // =========================
  const totalMemberPages = Math.ceil(dummyMembers.length / MEMBERS_PER_PAGE);

  const currentMembers = useMemo(() => {
    const startIndex = (memberPage - 1) * MEMBERS_PER_PAGE;

    const endIndex = startIndex + MEMBERS_PER_PAGE;

    return dummyMembers.slice(startIndex, endIndex);
  }, [memberPage]);

  // =========================
  // News Pagination Logic
  // =========================
  const totalNewsPages = Math.ceil(news.length / NEWS_PER_PAGE);

  const currentNews = useMemo(() => {
    const startIndex = (newsPage - 1) * NEWS_PER_PAGE;

    const endIndex = startIndex + NEWS_PER_PAGE;

    return news.slice(startIndex, endIndex);
  }, [newsPage, news]);

  // =========================
  // Fetch Data
  // =========================
  useEffect(() => {
    const fetchData = async () => {
      try {
        const dojoResponse = await getDojoById(id!);

        setDojo(dojoResponse);

        const newsResponse = await getNewsByDojoId(id!);

        setNews(newsResponse.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // =========================
  // Loading
  // =========================
  if (loading) {
    return <div className="p-10 text-center text-gray-500">Memuat dojo...</div>;
  }

  // =========================
  // Not Found
  // =========================
  if (!dojo) {
    return (
      <div className="p-10 text-center text-gray-500">
        Dojo tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back */}
      <Link
        to="/pusat/dojo"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Kembali
      </Link>

      {/* Header */}
      <div className="bg-white rounded-3xl border border-gray-100 p-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          {/* Left */}
          <div>
            <h1 className="text-4xl font-black text-gray-950">
              {dojo.dojoName}
            </h1>

            <div className="mt-4 flex flex-col gap-3 text-gray-600">
              {/* Location */}
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-blue-600" />

                {dojo.location}
              </div>

              {/* Phone */}
              <div className="flex items-center gap-2">
                <Phone size={18} className="text-blue-600" />

                {dojo.numberPhone}
              </div>

              {/* Training info */}
              <div className="flex items-center gap-2">
                <CalendarDays size={18} className="text-blue-600" />

                {dojo.trainingInfo}
              </div>

            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 w-full lg:w-auto">
            {/* Members */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 min-w-[180px]">
              <div className="flex items-center gap-2 mb-2">
                <Users size={18} className="text-blue-600" />

                <p className="text-sm font-semibold text-gray-500">Anggota</p>
              </div>

              <h2 className="text-3xl font-black text-gray-950">
                {dojo.totalMembers || 0}
              </h2>
            </div>

            {/* News */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 min-w-[180px]">
              <div className="flex items-center gap-2 mb-2">
                <Newspaper size={18} className="text-green-600" />

                <p className="text-sm font-semibold text-gray-500">Berita</p>
              </div>

              <h2 className="text-3xl font-black text-gray-950">
                {news.length}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-3xl border border-gray-100 p-2 flex gap-2 w-fit">
        <button
          onClick={() => setActiveTab("anggota")}
          className={`px-5 h-11 rounded-2xl text-sm font-semibold transition ${
            activeTab === "anggota"
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Anggota
        </button>

        <button
          onClick={() => setActiveTab("berita")}
          className={`px-5 h-11 rounded-2xl text-sm font-semibold transition ${
            activeTab === "berita"
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Berita
        </button>
      </div>

      {/* ========================= */}
      {/* Member Section */}
      {/* ========================= */}
      {activeTab === "anggota" && (
        <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-black text-gray-950">Daftar Anggota</h2>
          </div>

          <Table
            data={currentMembers}
            columns={[
              {
                header: "No",
                render: (_: any, index: number) =>
                  (memberPage - 1) * MEMBERS_PER_PAGE + index + 1,
              },

              {
                header: "Nama",
                render: (item: any) => (
                  <span className="font-semibold text-gray-900">
                    {item.name}
                  </span>
                ),
              },

              {
                header: "Sabuk",
                render: (item: any) => (
                  <span className="text-gray-700">{item.belt}</span>
                ),
              },

              {
                header: "Role",
                render: (item: any) => (
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                      item.role === "Pelatih"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {item.role}
                  </span>
                ),
              },

              {
                header: "Action",
                render: () => (
                  <div className="flex items-center justify-center">
                    <button className="inline-flex items-center justify-center px-4 h-9 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors">
                      Detail
                    </button>
                  </div>
                ),
              },
            ]}
            keyExtractor={(item) => item.id.toString()}
          />

          {/* Member Pagination */}
          <div className="p-6 border-t border-gray-100">
            <Pagination
              currentPage={memberPage}
              totalPages={totalMemberPages}
              onPageChange={setMemberPage}
            />
          </div>
        </div>
      )}

      {/* ========================= */}
      {/* News Section */}
      {/* ========================= */}
      {activeTab === "berita" && (
        <div className="bg-white rounded-3xl border border-gray-100 p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-black text-gray-950">Berita Dojo</h2>

            <p className="text-sm text-gray-500 mt-1">
              Informasi dan kegiatan terbaru dojo.
            </p>
          </div>

          {/* News Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {currentNews.map((item) => (
              <NewsCard
                key={item.newsId}
                newsId={item.newsId}
                title={item.title}
                description={item.content}
                date={new Date(item.createdAt).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
                image={item.imageUrl}
                author={item.author.name}
              />
            ))}
          </div>

          {/* News Pagination */}
          <div className="mt-8">
            <Pagination
              currentPage={newsPage}
              totalPages={totalNewsPages}
              onPageChange={setNewsPage}
            />
          </div>
        </div>
      )}
    </div>
  );
}
