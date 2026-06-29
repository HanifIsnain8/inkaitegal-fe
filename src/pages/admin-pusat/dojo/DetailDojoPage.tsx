import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Users,
  Newspaper,
  CalendarDays,
  Mail,
} from "lucide-react";
import type { Dojo } from "@/types/dojo";
import type { News } from "@/types/news";
import { getDojoById } from "@/services/dojoService";
import { getAllNews } from "@/services/newsService";
import type { Karateka } from "@/types/karateka";
import { getAllKarateka } from "@/services/karatekaService";
import KaratekaTable from "@/components/karateka/KaratekaTable";
import NewsTable from "@/components/news/NewsTable";
import type { Training } from "@/types/training";
import { getAllTrainings } from "@/services/trainingService";
import TrainingTable from "@/components/training/TrainingTable";
import type { AttendanceRecap } from "@/types/attendance";
import { getAttendanceRecap } from "@/services/attendanceService";
import AttendanceRecapTable from "@/components/attendances/AttendanceRecapTable";
import type { PaginationData } from "@/types/pagination";
import Pagination from "@/components/ui/Pagination";

export default function DetailDojoPage() {
  const { id } = useParams();
  const [dojo, setDojo] = useState<Dojo | null>(null);
  const [members, setMembers] = useState<Karateka[]>([]);
  const [news, setNews] = useState<News[]>([]);
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [recaps, setRecaps] = useState<AttendanceRecap[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMembers, setLoadingMembers] = useState(false);
  const [loadingNews, setLoadingNews] = useState(false);
  const [loadingTrainings, setLoadingTrainings] = useState(false);
  const [loadingRecap, setLoadingRecap] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "anggota" | "berita" | "latihan" | "rekap"
  >("anggota");
  const [trainingMonth, setTrainingMonth] = useState(new Date().getMonth() + 1);
  const [trainingYear, setTrainingYear] = useState(new Date().getFullYear());
  const [recapMonth, setRecapMonth] = useState(new Date().getMonth() + 1);
  const [recapYear, setRecapYear] = useState(new Date().getFullYear());
  const [pageNews, setPageNews] = useState(1);
  const [paginationNews, setPaginationNews] = useState<PaginationData | null>(
    null,
  );
  const [pageKaratekas, setPageKaratekas] = useState(1);
  const [paginationKaratekas, setPaginationKaratekas] =
    useState<PaginationData | null>(null);
  const [pageTrainings, setPageTrainings] = useState(1);
  const [paginationTrainings, setPaginationTrainings] =
    useState<PaginationData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dojoResponse] = await Promise.all([getDojoById(id!)]);

        setDojo(dojoResponse);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const fetchMembers = async () => {
    try {
      setLoadingMembers(true);

      const response = await getAllKarateka(pageKaratekas, 5, undefined, id);

      setMembers(response.data.items);
      setPaginationKaratekas(response.data.pagination);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingMembers(false);
    }
  };

  const fetchNews = async () => {
    try {
      setLoadingNews(true);

      const response = await getAllNews(pageNews, 5, undefined, undefined, id);

      setNews(response.data.items);
      setPaginationNews(response.data.pagination);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingNews(false);
    }
  };

  const fetchTrainings = async () => {
    try {
      setLoadingTrainings(true);

      const response = await getAllTrainings(
        pageTrainings,
        5,
        id,
        String(trainingMonth),
        String(trainingYear),
      );

      setTrainings(response.data.items);
      setPaginationTrainings(response.data.pagination);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingTrainings(false);
    }
  };

  const fetchRecaps = async () => {
    try {
      setLoadingRecap(true);

      const response = await getAttendanceRecap(id!, recapMonth, recapYear);

      setRecaps(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingRecap(false);
    }
  };

  useEffect(() => {
    if (activeTab !== "anggota") return;

    fetchMembers();
  }, [activeTab, pageKaratekas]);

  useEffect(() => {
    if (activeTab !== "berita") return;

    fetchNews();
  }, [activeTab, pageNews]);

  useEffect(() => {
    if (!id || activeTab !== "latihan") return;

    fetchTrainings();
  }, [id, activeTab, trainingMonth, trainingYear, pageTrainings]);

  useEffect(() => {
    if (activeTab !== "rekap") return;

    fetchRecaps();
  }, [activeTab, recapMonth, recapYear]);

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
              {/* <div className="flex items-center gap-2">
                <Mail size={18} className="text-blue-600" />

                {dojo.email}
              </div> */}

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

                <p className="text-sm font-semibold text-gray-500">Karateka</p>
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
                {paginationNews?.totalItems ?? 0}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-3xl border border-gray-100 p-2 flex gap-2 overflow-x-auto">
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

        <button
          onClick={() => setActiveTab("rekap")}
          className={`px-5 h-11 rounded-2xl text-sm font-semibold transition ${
            activeTab === "rekap"
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          Rekap
        </button>
      </div>

      {activeTab === "anggota" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-gray-950">
                Daftar Anggota
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Seluruh anggota yang terdaftar pada dojo ini.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <KaratekaTable
              karateka={members}
              loading={loadingMembers}
              currentPage={paginationKaratekas?.page ?? 1}
              limit={paginationKaratekas?.limit ?? 10}
              onDeleted={fetchMembers}
              onRefresh={fetchMembers}
              readOnly
            />

            {paginationKaratekas && paginationKaratekas.totalItems > 0 && (
              <div className="p-6 border-t border-gray-100">
                <Pagination
                  currentPage={paginationKaratekas?.page ?? 1}
                  totalPages={paginationKaratekas?.totalPages ?? 1}
                  onPageChange={setPageKaratekas}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "berita" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-gray-950">
                Daftar Berita
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Seluruh berita yang terdaftar pada dojo ini.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <NewsTable
              news={news}
              loading={loadingNews}
              currentPage={paginationNews?.page ?? 1}
              limit={paginationNews?.limit ?? 10}
              onDeleted={fetchNews}
            />

            {paginationNews && paginationNews.totalItems > 0 && (
              <div className="p-6 border-t border-gray-100">
                <Pagination
                  currentPage={paginationNews?.page ?? 1}
                  totalPages={paginationNews?.totalPages ?? 1}
                  onPageChange={setPageNews}
                />
              </div>
            )}
          </div>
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
                value={trainingMonth}
                onChange={(e) => {
                  setPageTrainings(1);
                  setTrainingMonth(Number(e.target.value));
                }}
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
                value={trainingYear}
                onChange={(e) => {
                  setPageTrainings(1);
                  setTrainingYear(Number(e.target.value));
                }}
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

          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <TrainingTable
              trainings={trainings}
              loading={loadingTrainings}
              currentPage={paginationTrainings?.page ?? 1}
              limit={paginationTrainings?.limit ?? 10}
              readOnly
            />

            {paginationTrainings && paginationTrainings.totalItems > 0 && (
              <div className="p-6 border-t border-gray-100">
                <Pagination
                  currentPage={paginationTrainings?.page ?? 1}
                  totalPages={paginationTrainings?.totalPages ?? 1}
                  onPageChange={setPageTrainings}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "rekap" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-gray-950">
                Rekap Kehadiran
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Rekap kehadiran anggota dojo.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <select
                value={recapMonth}
                onChange={(e) => setRecapMonth(Number(e.target.value))}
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
                value={recapYear}
                onChange={(e) => setRecapYear(Number(e.target.value))}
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

          <AttendanceRecapTable recaps={recaps} loading={loadingRecap} />
        </div>
      )}
    </div>
  );
}
