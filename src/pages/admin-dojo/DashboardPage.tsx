import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, UserCheck, Newspaper, Trophy } from "lucide-react";
import { getDashboardDojo } from "@/services/dashboardService";
import type { DashboardDojo } from "@/types/dashboard";

export default function DashboardDojoPage() {
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState<DashboardDojo | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getDashboardDojo();

        setDashboard(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const stats = [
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
    {
      title: "Total Prestasi",
      value: dashboard?.totalAchievement ?? 0,
      icon: Trophy,
    },
    {
      title: "Total Berita",
      value: dashboard?.totalNews ?? 0,
      icon: Newspaper,
    },
  ];

  const latestMembers = [
    {
      name: "Rina Putri",
      belt: "Hijau",
      role: "Murid",
    },
    {
      name: "Yoga Pratama",
      belt: "Coklat I",
      role: "Murid",
    },
    {
      name: "Dimas Saputra",
      belt: "Biru II",
      role: "Murid",
    },
    {
      name: "Ahmad Fauzi",
      belt: "Kuning II",
      role: "Murid",
    },
  ];

  const latestAchievements = [
    {
      name: "Hanif Isnain",
      competition: "Kejurda Karate Jateng",
      achievement: "Juara 1",
    },
    {
      name: "Rina Putri",
      competition: "O2SN Kota Tegal",
      achievement: "Juara 2",
    },
    {
      name: "Yoga Pratama",
      competition: "FORKI Open",
      achievement: "Juara 3",
    },
  ];

  const latestNews = [
    {
      title: "Latihan Gabungan Inkai Tegal",
      date: "2 hari lalu",
    },
    {
      title: "Persiapan Kejurda Karate Jawa Tengah",
      date: "5 hari lalu",
    },
    {
      title: "Ujian Kenaikan Sabuk Periode Juni",
      date: "1 minggu lalu",
    },
  ];

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
        Memuat dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-gray-950">Dashboard Dojo</h1>

        <p className="text-gray-500 mt-1">
          Ringkasan aktivitas dan informasi dojo.
        </p>
      </div>

      {/* Statistics */}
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

      {/* Members + Achievement */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Latest Members */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold">Anggota Terbaru</h2>

            <Link
              to="/dojo/anggota"
              className="text-sm text-blue-600 font-semibold"
            >
              Lihat Semua
            </Link>
          </div>

          <div className="space-y-4">
            {latestMembers.map((member, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b border-gray-100 pb-3 last:border-0"
              >
                <div>
                  <p className="font-semibold text-gray-900">{member.name}</p>

                  <p className="text-sm text-gray-500">{member.belt}</p>
                </div>

                <span className="text-sm text-gray-600">{member.role}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Achievement */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold">Prestasi Terbaru</h2>
          </div>

          <div className="space-y-4">
            {latestAchievements.map((achievement, index) => (
              <div
                key={index}
                className="border-b border-gray-100 pb-3 last:border-0"
              >
                <p className="font-semibold text-gray-900">
                  {achievement.name}
                </p>

                <p className="text-sm text-gray-500">
                  {achievement.competition}
                </p>

                <p className="text-sm font-medium text-green-600 mt-1">
                  {achievement.achievement}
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

        <div className="grid gap-4 md:grid-cols-3">
          {latestNews.map((news, index) => (
            <div key={index} className="border border-gray-100 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 line-clamp-2">
                {news.title}
              </h3>

              <p className="text-sm text-gray-500 mt-2">{news.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
