import { Link } from "react-router-dom";
import { Building2, Users, UserCheck, Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import type { DashboardPusat } from "@/types/dashboard";
import {
  getDashboardPusat,
  getLastAchievement,
  getLastNews,
} from "@/services/dashboardService";
import type { News } from "@/types/news";
import NewsCard from "@/components/news/NewsCard";
import type { Dojo } from "@/types/dojo";
import { getAllDojo } from "@/services/dojoService";
import type { Competition } from "@/types/competition";
import { getAchievementLabel } from "@/utils/competition";

export default function DashboardPusatPage() {
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState<DashboardPusat | null>(null);
  const [latestNews, setLatestNews] = useState<News[]>([]);
  const [latestAchievements, setlatestAchievements] = useState<Competition[]>(
    [],
  );
  const [topDojo, setTopDojo] = useState<Dojo[]>([]);

  const fetchNews = async () => {
    try {
      const response = await getLastNews();

      setLatestNews(response.data.slice(0, 3));
    } catch (error) {
      console.error(error);
    }
  };

  const fetchTopDojo = async () => {
    try {
      const response = await getAllDojo(1, 5);

      setTopDojo(response.data.items);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchLatestCompetitions = async () => {
    try {
      const response = await getLastAchievement();

      setlatestAchievements(response.data.slice(0, 3));
    } catch (error) {
      console.error(error);
    }
  };

  const fetchDashboard = async () => {
    try {
      const response = await getDashboardPusat();

      setDashboard(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
    fetchNews();
    fetchTopDojo();
    fetchLatestCompetitions();
  }, []);

  const stats = [
    {
      title: "Total Dojo",
      value: dashboard?.totalDojo ?? 0,
      icon: Building2,
    },
    {
      title: "Total Karateka Aktif",
      value: dashboard?.activeKarateka ?? 0,
      icon: Users,
    },
    {
      title: "Total Pelatih",
      value: dashboard?.totalCoach ?? 0,
      icon: UserCheck,
    },
    // {
    //   title: "Total Murid",
    //   value: dashboard?.totalStudent ?? 0,
    //   icon: UserCheck,
    // },
    // {
    //   title: "Active",
    //   value: dashboard?.activeKarateka ?? 0,
    //   icon: Newspaper,
    // },
    // {
    //   title: "Non Active",
    //   value: dashboard?.inactiveKarateka ?? 0,
    //   icon: Newspaper,
    // },
    // {
    //   title: "Total Berita",
    //   value: dashboard?.totalNews ?? 0,
    //   icon: Newspaper,
    // },
    {
      title: "Total Prestasi",
      value: dashboard?.totalAchievement ?? 0,
      icon: Trophy,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-gray-950">Dashboard Pusat</h1>

        <p className="text-gray-500 mt-1">
          Ringkasan data dan aktivitas seluruh dojo.
        </p>
      </div>

      {/* Statistik */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-white rounded-2xl border border-gray-100 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{item.title}</p>

                  <h2 className="text-3xl font-black text-gray-950 mt-2">
                    {item.value}
                  </h2>
                </div>

                <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ranking Dojo & Prestasi */}
      <div className="grid gap-6 lg:grid-cols-2 items-start">
        {/* Ranking Dojo */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-gray-900 tracking-tight">
                Top Dojo
              </h2>
              <span className="px-2 py-0.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-full">
                Teraktif
              </span>
            </div>

            <Link
              to="/pusat/dojo"
              className="text-sm text-blue-600 font-semibold hover:text-blue-700 transition-colors"
            >
              Lihat Semua
            </Link>
          </div>

          {!topDojo || topDojo.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-gray-200 rounded-xl bg-gray-50/30">
              <p className="text-sm font-medium text-gray-500">
                Belum ada data dojo
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Data peringkat akan muncul setelah dojo terdaftar.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {topDojo.map((dojo, index) => {
                const rankColors =
                  index === 0
                    ? "bg-amber-50 text-amber-600 font-extrabold"
                    : index === 1
                      ? "bg-slate-100 text-slate-600 font-bold"
                      : index === 2
                        ? "bg-orange-50 text-orange-600 font-bold"
                        : "text-gray-400 font-medium";

                return (
                  <div
                    key={dojo.dojoId}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50/80 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`w-7 h-7 flex items-center justify-center text-sm rounded-lg ${rankColors}`}
                      >
                        {index + 1}
                      </span>

                      <div>
                        <p className="font-semibold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">
                          {dojo.dojoName}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {dojo.totalMembers} Anggota
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-medium px-2 py-1 bg-gray-50 text-gray-500 rounded-md group-hover:bg-white transition-colors">
                      Peringkat {index + 1}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Prestasi */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 tracking-tight mb-6">
            Prestasi Terbaru
          </h2>

          {!setlatestAchievements || setlatestAchievements.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-gray-200 rounded-xl bg-gray-50/30">
              <p className="text-sm font-medium text-gray-500">
                Belum ada prestasi terbaru
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Riwayat kompetisi dan juara akan tampil di sini.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {latestAchievements.map((item) => (
                <div
                  key={item.competitionId}
                  className="flex items-start justify-between gap-4 p-4 rounded-xl border border-gray-50 hover:border-gray-100 hover:bg-gray-50/50 transition-all"
                >
                  <div className="space-y-1">
                    <p className="font-semibold text-gray-900 text-sm leading-tight">
                      {item.karateka.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      <span className="font-medium text-gray-700">
                        {item.competitionName}
                      </span>
                      <span className="mx-1.5 text-gray-300">•</span>
                      {item.dojo.dojoName}
                    </p>
                  </div>

                  <span className="shrink-0 inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100/50">
                    {getAchievementLabel(item.achievement)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Latest News */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-gray-900 tracking-tight">
              Berita Terbaru
            </h2>
            {latestNews && latestNews.length > 0 && (
              <span className="px-2 py-0.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-full">
                Update
              </span>
            )}
          </div>

          {latestNews && latestNews.length > 0 && (
            <Link
              to="/dojo/berita"
              className="text-sm text-blue-600 font-semibold hover:text-blue-700 transition-colors"
            >
              Lihat Semua
            </Link>
          )}
        </div>

        {!latestNews || latestNews.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-gray-200 rounded-xl bg-gray-50/30">
            <p className="text-sm font-medium text-gray-500">
              Belum ada berita terbaru
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Informasi dan pengumuman penting akan muncul di sini.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {latestNews.map((news) => {
              const formattedDate = news.createdAt
                ? new Date(news.createdAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : "-";

              return (
                <NewsCard
                  key={news.newsId}
                  newsId={news.newsId}
                  title={news.title}
                  description={news.content}
                  date={formattedDate}
                  image={news.imageUrl}
                  author={news.author?.name || "Admin"}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
