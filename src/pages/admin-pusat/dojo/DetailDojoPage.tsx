import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Users,
  Newspaper,
  CalendarDays,
} from "lucide-react";
import type { Dojo } from "@/types/dojo";
import type { News } from "@/types/news";
import { getDojoById } from "@/services/dojoService";
import { getNewsByDojoId } from "@/services/newsService";
import type { Karateka } from "@/types/karateka";
import { getKaratekaByDojoId } from "@/services/karatekaService";
import KaratekaTable from "@/components/karateka/KaratekaTable";
import NewsTable from "@/components/news/NewsTable";
import type { Training } from "@/types/training";
import { getTrainings } from "@/services/trainingService";
import TrainingTable from "@/components/training/TrainingTable";

export default function DetailDojoPage() {
  const { id } = useParams();
  const [dojo, setDojo] = useState<Dojo | null>(null);
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingTrainings, setLoadingTrainings] = useState(false);
  const [members, setMembers] = useState<Karateka[]>([]);
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [activeTab, setActiveTab] = useState<"anggota" | "berita" | "latihan">(
    "anggota",
  );

  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dojoResponse, newsResponse, memberResponse] = await Promise.all([
          getDojoById(id!),
          getNewsByDojoId(id!),
          getKaratekaByDojoId(id!),
        ]);

        setDojo(dojoResponse);
        setNews(newsResponse.data);
        setMembers(memberResponse.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const fetchTrainings = async () => {
    try {
      setLoadingTrainings(true);

      const response = await getTrainings(id, String(month), String(year));

      setTrainings(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingTrainings(false);
    }
  };

  useEffect(() => {
    if (!id) return;

    fetchTrainings();
  }, [id, month, year]);

  if (loading) {
    return <div className="p-10 text-center text-gray-500">Memuat dojo...</div>;
  }

  if (!dojo) {
    return (
      <div className="p-10 text-center text-gray-500">
        Dojo tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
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

        <button
          onClick={() => setActiveTab("latihan")}
          className={`px-5 h-11 rounded-2xl text-sm font-semibold transition ${
            activeTab === "latihan"
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Latihan
        </button>
      </div>

      {activeTab === "anggota" && (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl border border-gray-100 p-6">
            <h2 className="text-xl font-black text-gray-950">Daftar Anggota</h2>

            <p className="text-sm text-gray-500 mt-1">
              Seluruh anggota yang terdaftar pada dojo ini.
            </p>
          </div>

          <KaratekaTable karateka={members} loading={loading} readOnly />
        </div>
      )}

      {activeTab === "berita" && (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl border border-gray-100 p-6">
            <h2 className="text-xl font-black text-gray-950">Daftar Berita</h2>

            <p className="text-sm text-gray-500 mt-1">
              Seluruh berita yang terdaftar pada dojo ini.
            </p>
          </div>

          <NewsTable news={news} loading={loading} />
        </div>
      )}

      {activeTab === "latihan" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-xl font-black text-gray-950">
                Jadwal Latihan
              </h1>

              <p className="text-sm text-gray-500">
                Kelola jadwal latihan dojo.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                className="h-10 px-3 border border-gray-300 rounded-lg"
              >
                <option value={1}>Januari</option>
                <option value={2}>Februari</option>
                <option value={3}>Maret</option>
                <option value={4}>April</option>
                <option value={5}>Mei</option>
                <option value={6}>Juni</option>
                <option value={7}>Juli</option>
                <option value={8}>Agustus</option>
                <option value={9}>September</option>
                <option value={10}>Oktober</option>
                <option value={11}>November</option>
                <option value={12}>Desember</option>
              </select>

              <select
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="h-10 px-3 border border-gray-300 rounded-lg"
              >
                {Array.from(
                  { length: 5 },
                  (_, i) => new Date().getFullYear() - 2 + i,
                ).map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <TrainingTable trainings={trainings} loading={loading} readOnly />
        </div>
      )}
    </div>
  );
}
