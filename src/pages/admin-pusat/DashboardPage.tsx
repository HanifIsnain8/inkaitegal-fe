import { Link } from "react-router-dom";
import { Building2, Users, UserCheck, Newspaper, Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import type { DashboardPusat } from "@/types/dashboard";
import { getDashboardPusat } from "@/services/dashboardService";
import type { News } from "@/types/news";
import { getAllNews } from "@/services/newsService";
import NewsCard from "@/components/news/NewsCard";

export default function DashboardPusatPage() {
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState<DashboardPusat | null>(null);
  const [latestNews, setLatestNews] = useState<News[]>([]);

  const fetchNews = async () => {
    try {
      const response = await getAllNews();

      setLatestNews(response.data.slice(0, 3));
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
  }, []);

  const stats = [
    {
      title: "Total Dojo",
      value: dashboard?.totalDojo ?? 0,
      icon: Building2,
    },
    {
      title: "Total Anggota",
      value: dashboard?.totalStudent ?? 0,
      icon: Users,
    },
    {
      title: "Total Pelatih",
      value: dashboard?.totalInstructor ?? 0,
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

  const latestAchievements = [
    {
      name: "Hanif Isnain",
      dojo: "Dojo Harkat",
      achievement: "Juara 1 Kejurda Jateng",
    },
    {
      name: "Rina Putri",
      dojo: "Dojo Slawi",
      achievement: "Juara 2 O2SN Kota",
    },
    {
      name: "Yoga Pratama",
      dojo: "Dojo Adiwerna",
      achievement: "Juara 3 FORKI Open",
    },
  ];

  const topDojos = [
    {
      name: "Dojo Harkat",
      members: 87,
    },
    {
      name: "Dojo Slawi",
      members: 74,
    },
    {
      name: "Dojo Adiwerna",
      members: 63,
    },
    {
      name: "Dojo Brebes",
      members: 55,
    },
    {
      name: "Dojo Margadana",
      members: 48,
    },
  ];

  return (
    <div className="space-y-6">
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

      {/* Ranking Dojo & Berita */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Ranking Dojo */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold">Top Dojo</h2>

            <Link
              to="/pusat/dojo"
              className="text-sm text-blue-600 font-semibold"
            >
              Lihat Semua
            </Link>
          </div>

          <div className="space-y-4">
            {topDojos.map((dojo, index) => (
              <div
                key={dojo.name}
                className="flex items-center justify-between border-b border-gray-100 pb-3 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </span>

                  <span className="font-semibold text-gray-900">
                    {dojo.name}
                  </span>
                </div>

                <span className="text-sm text-gray-500">
                  {dojo.members} anggota
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Prestasi */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold mb-5">Prestasi Terbaru</h2>

          <div className="space-y-4">
            {latestAchievements.map((item, index) => (
              <div
                key={index}
                className="border-b border-gray-100 pb-3 last:border-0"
              >
                <p className="font-semibold text-gray-900">{item.name}</p>

                <p className="text-sm text-gray-500">{item.dojo}</p>

                <p className="text-sm font-medium text-green-600 mt-1">
                  {item.achievement}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Latest News */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold">Berita Terbaru</h2>

          <Link
            to="/dojo/berita"
            className="text-sm text-blue-600 font-semibold"
          >
            Lihat Semua
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {latestNews.map((news) => (
            <NewsCard
              key={news.newsId}
              newsId={news.newsId}
              title={news.title}
              description={news.content}
              date={new Date(news.createdAt).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
              image={news.imageUrl}
              author={news.author.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
