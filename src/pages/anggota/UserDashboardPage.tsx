import { useEffect, useState } from "react";
import BeltBadge from "@/components/ui/BeltBadge";
import { useAuth } from "@/context/AuthContext";
import { getRoutePrefix } from "@/lib/route";
import { getLastNews, getTodayTrainings } from "@/services/dashboardService";
import {
  Award,
  Building2,
  Calendar,
  Clock,
  Megaphone,
  UserCheck,
  UserX,
  XCircle,
  Loader2,
  Image as ImageIcon,
  User,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import type { Training } from "@/types/training";
import type { News } from "@/types/news";

export default function UserDashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [news, setNews] = useState<News[]>([]);
  const [loadingNews, setLoadingNews] = useState<boolean>(true);

  // State untuk Jadwal Latihan
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [loadingTrainings, setLoadingTrainings] = useState<boolean>(true);

  const status = user?.karateka?.status;
  const rejectionReason = user?.karateka?.rejectionReason;

  const isPending = status === "PENDING";
  const isRejected = status === "REJECTED";
  const isInactive = status === "INACTIVE";
  const isActive = status == "ACTIVE";

  const routePrefix = getRoutePrefix(user?.role);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoadingNews(true);
        const response = await getLastNews();
        const newsData = Array.isArray(response)
          ? response
          : response.data || [];
        setNews(newsData);
      } catch (error) {
        console.error("Gagal mengambil berita terbaru:", error);
      } finally {
        setLoadingNews(false);
      }
    };

    const fetchTodayTrainings = async () => {
      try {
        setLoadingTrainings(true);
        const response = await getTodayTrainings();
        const trainingData = Array.isArray(response)
          ? response
          : response.data || [];
        setTrainings(trainingData);
      } catch (error) {
        console.error("Gagal mengambil jadwal latihan hari ini:", error);
      } finally {
        setLoadingTrainings(false);
      }
    };

    fetchNews();
    fetchTodayTrainings();
  }, []);

  // Format Tanggal
  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Format Jam (HH:mm WIB)
  const formatTime = (isoString?: string) => {
    if (!isoString) return "";
    return new Date(isoString).toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  return (
    <div>
      {/* BANNER STATUS: PENDING */}
      {isPending && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start gap-4">
          <div className="p-2.5 bg-amber-100 text-amber-700 rounded-xl shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-base font-semibold text-amber-900">
              Keanggotaan Menunggu Verifikasi
            </h3>
            <p className="text-sm text-amber-700 mt-1">
              Data pendaftaran Anda saat ini sedang dalam proses pemeriksaan
              oleh Admin Dojo. Harap tunggu hingga verifikasi selesai. Fitur
              utama akan dibuka setelah status Anda <strong>Aktif</strong>.
            </p>
          </div>
        </div>
      )}

      {/* BANNER STATUS: REJECTED */}
      {isRejected && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start gap-4">
          <div className="p-2.5 bg-rose-100 text-rose-700 rounded-xl shrink-0">
            <XCircle className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-base font-semibold text-rose-900">
              Pendaftaran Ditolak
            </h3>
            <p className="text-sm text-rose-700 mt-1">
              Permohonan keanggotaan Anda ditolak oleh Admin.
            </p>
            {rejectionReason && (
              <div className="mt-2 p-3 bg-white/80 rounded-xl border border-rose-200">
                <p className="text-xs font-semibold text-rose-900">
                  Alasan Penolakan:
                </p>
                <p className="text-xs text-rose-700 mt-0.5">
                  {rejectionReason}
                </p>
              </div>
            )}
            <div className="mt-4">
              <Link
                to={`${routePrefix}/dashboard/pendaftaran/${user?.karateka?.karatekaId}`}
                className="inline-flex items-center text-xs font-semibold bg-rose-600 text-white px-4 py-2 rounded-xl hover:bg-rose-700 transition"
              >
                Perbaiki Data Profil →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* BANNER STATUS: INACTIVE */}
      {isInactive && (
        <div className="bg-gray-100 border border-gray-300 rounded-2xl p-5 flex flex-col sm:flex-row items-start gap-4">
          <div className="p-2.5 bg-gray-200 text-gray-700 rounded-xl shrink-0">
            <UserX className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-base font-semibold text-gray-900">
              Keanggotaan Nonaktif
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Status keanggotaan Anda saat ini dinonaktifkan. Silakan hubungi
              pengurus atau Admin Dojo untuk aktivasi kembali.
            </p>
          </div>
        </div>
      )}
      {isActive && (
        <div className="space-y-6">
          {/* Header Welcoming */}
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Selamat Datang, {user?.karateka?.name || "Inkai Tegal"}! 👋
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Pantau aktivitas latihan dan perkembangan tingkatan sabuk Anda di
              sini.
            </p>
          </div>

          {/* RINGKASAN PROFIL */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-gray-100">
              <div className="flex items-center gap-4 pt-4 md:pt-0">
                <div
                  className={`p-3 rounded-xl shrink-0 ${
                    isInactive
                      ? isRejected
                        ? "bg-rose-100 text-rose-600"
                        : "bg-amber-100 text-amber-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {isInactive ? (
                    isRejected ? (
                      <XCircle className="w-6 h-6" />
                    ) : (
                      <Clock className="w-6 h-6" />
                    )
                  ) : (
                    <UserCheck className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500">
                    Status Keanggotaan
                  </p>
                  <span
                    className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      status === "ACTIVE"
                        ? "bg-green-100 text-green-800"
                        : status === "REJECTED"
                          ? "bg-rose-100 text-rose-800"
                          : status === "INACTIVE"
                            ? "bg-gray-200 text-gray-800"
                            : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {status || "PENDING"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-6">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-xl shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 mb-1">
                    Tingkatan Sabuk
                  </p>
                  {user?.karateka?.belt ? (
                    <BeltBadge belt={user.karateka.belt} />
                  ) : (
                    <span className="text-sm font-semibold text-gray-700">
                      -
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-6">
                <div className="p-3 bg-purple-100 text-purple-600 rounded-xl shrink-0">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500">Dojo Asal</p>
                  <p className="text-base font-bold text-gray-800 mt-0.5">
                    {user?.karateka?.dojo?.dojoName || "-"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* KONTEN UTAMA DUA KOLOM */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Kolom Kiri: Jadwal Latihan */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  Jadwal Latihan Hari Ini
                </h2>
              </div>

              {loadingTrainings ? (
                <div className="flex items-center justify-center py-6 text-gray-400 gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="text-xs">Memuat jadwal latihan...</span>
                </div>
              ) : trainings.length > 0 ? (
                <div className="space-y-3">
                  {trainings.map((item) => (
                    <div
                      key={item.trainingId}
                      className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-slate-200 transition space-y-2"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-sm text-gray-800">
                            {item.title}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {formatTime(item.trainingStart)} -{" "}
                            {formatTime(item.trainingEnd)} WIB •{" "}
                            {item.dojo?.dojoName || "Dojo"}
                          </p>
                        </div>
                        <span className="px-2.5 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-semibold shrink-0">
                          Hari Ini
                        </span>
                      </div>

                      {/* List Pelatih */}
                      {item.coaches && item.coaches.length > 0 && (
                        <div className="flex items-center gap-2 pt-1 border-t border-slate-200/60 text-xs text-gray-600">
                          <User className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          <span className="text-gray-400">Pelatih:</span>
                          <div className="flex flex-wrap gap-1.5 items-center">
                            {item.coaches.map((coach) => (
                              <span
                                key={coach.karatekaId}
                                className="font-medium text-gray-700 bg-white px-2 py-0.5 rounded border border-gray-200 text-[11px]"
                              >
                                {coach.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-400 italic py-6 text-center">
                  Tidak ada jadwal latihan untuk hari ini.
                </p>
              )}
            </div>

            {/* Kolom Kanan: Berita Terbaru */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <Megaphone className="w-5 h-5 text-amber-500" />
                  Berita Terbaru
                </h2>
                <button
                  onClick={() => navigate(`${routePrefix}/berita`)}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
                >
                  Lihat Semua
                </button>
              </div>

              {loadingNews ? (
                <div className="flex items-center justify-center py-6 text-gray-400 gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="text-xs">Memuat berita...</span>
                </div>
              ) : news.length > 0 ? (
                <div className="space-y-4 divide-y divide-gray-100">
                  {news.map((item, index) => (
                    <div
                      key={item.newsId}
                      className={`${index !== 0 ? "pt-4" : ""} flex gap-4 items-start`}
                    >
                      {item.imageUrl ? (
                        <div
                          onClick={() =>
                            navigate(`${routePrefix}/berita/${item.newsId}`)
                          }
                          className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 cursor-pointer"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-full h-full object-cover hover:scale-105 transition duration-300"
                          />
                        </div>
                      ) : (
                        <div
                          onClick={() =>
                            navigate(`${routePrefix}/berita/${item.newsId}`)
                          }
                          className="w-24 h-24 shrink-0 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200/60 cursor-pointer"
                        >
                          <ImageIcon className="w-6 h-6 opacity-50" />
                        </div>
                      )}

                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between gap-1 text-[11px] text-gray-400">
                          {item.createdAt && (
                            <span className="shrink-0 ml-auto">
                              {formatDate(item.createdAt)}
                            </span>
                          )}
                        </div>

                        <h3
                          onClick={() =>
                            navigate(`${routePrefix}/berita/${item.newsId}`)
                          }
                          className="text-sm font-bold text-gray-800 line-clamp-1 leading-snug hover:text-blue-600 transition cursor-pointer"
                        >
                          {item.title}
                        </h3>

                        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                          {item.content || "-"}
                        </p>

                        {item.author?.username && (
                          <p className="text-[11px] text-gray-400 pt-0.5">
                            Oleh:{" "}
                            <span className="font-medium text-gray-600">
                              {item.author.username}
                            </span>
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-400 italic py-4 text-center">
                  Belum ada berita terbaru.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
