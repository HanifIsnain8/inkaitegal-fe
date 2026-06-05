import { Link } from "react-router-dom";
import { Building2, Users, UserCheck, Newspaper, Trophy } from "lucide-react";

export default function DashboardPusatPage() {
  const stats = [
    {
      title: "Total Dojo",
      value: 25,
      icon: Building2,
    },
    {
      title: "Total Anggota",
      value: 870,
      icon: Users,
    },
    {
      title: "Total Pelatih",
      value: 34,
      icon: UserCheck,
    },
    {
      title: "Total Berita",
      value: 56,
      icon: Newspaper,
    },
    {
      title: "Total Prestasi",
      value: 146,
      icon: Trophy,
    },
  ];

  const latestDojos = [
    {
      name: "Dojo Harkat",
      location: "Tegal Barat",
    },
    {
      name: "Dojo Slawi",
      location: "Slawi",
    },
    {
      name: "Dojo Adiwerna",
      location: "Adiwerna",
    },
    {
      name: "Dojo Brebes",
      location: "Brebes",
    },
    {
      name: "Dojo Margadana",
      location: "Margadana",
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

  const latestNews = [
    {
      title: "Latihan Gabungan Inkai Kabupaten Tegal",
      date: "2 hari lalu",
    },
    {
      title: "Persiapan Kejurda Jawa Tengah",
      date: "4 hari lalu",
    },
    {
      title: "Ujian Kenaikan Sabuk Semester Genap",
      date: "1 minggu lalu",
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
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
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

      {/* Dojo Terbaru & Prestasi */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Dojo Terbaru */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold">Dojo Terbaru</h2>

            <Link
              to="/pusat/dojo"
              className="text-sm text-blue-600 font-semibold"
            >
              Lihat Semua
            </Link>
          </div>

          <div className="space-y-4">
            {latestDojos.map((dojo, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b border-gray-100 pb-3 last:border-0"
              >
                <div>
                  <p className="font-semibold text-gray-900">{dojo.name}</p>

                  <p className="text-sm text-gray-500">{dojo.location}</p>
                </div>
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

      {/* Ranking Dojo & Berita */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Ranking Dojo */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold mb-5">Top Dojo</h2>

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

        {/* Berita */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold">Berita Terbaru</h2>

            <Link
              to="/pusat/berita"
              className="text-sm text-blue-600 font-semibold"
            >
              Lihat Semua
            </Link>
          </div>

          <div className="space-y-4">
            {latestNews.map((news, index) => (
              <div
                key={index}
                className="border-b border-gray-100 pb-3 last:border-0"
              >
                <h3 className="font-semibold text-gray-900">{news.title}</h3>

                <p className="text-sm text-gray-500 mt-1">{news.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
