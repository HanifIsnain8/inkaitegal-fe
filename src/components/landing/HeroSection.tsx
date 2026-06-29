import { useEffect, useState } from "react";
import type { DashboardPusat } from "@/types/dashboard";
import { ShieldCheck, Users, Trophy, Award } from "lucide-react";
import { getDashboardPusat } from "@/services/dashboardService";

export default function HeroSection() {
  const [dashboard, setDashboard] = useState<DashboardPusat | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getDashboardPusat();

        setDashboard(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchDashboard();
  }, []);

  const stats = [
    {
      id: 1,
      value: dashboard?.totalDojo,
      label: "Dojo Resmi",
      desc: "Tersebar di wilayah Kota Tegal",
      icon: <ShieldCheck size={28} className="text-blue-600" />,
    },

    {
      id: 2,
      value: dashboard?.totalKarateka,
      label: "Karateka Aktif",
      desc: "Dari sabuk putih hingga hitam",
      icon: <Users size={28} className="text-blue-600" />,
    },

    {
      id: 3,
      value: dashboard?.totalAchievement,
      label: "Prestasi",
      desc: "Tingkat regional & nasional",
      icon: <Trophy size={28} className="text-blue-600" />,
    },

    {
      id: 4,
      value: dashboard?.totalCoach,
      label: "Sabuk Hitam (DAN)",
      desc: "Pelatih & senior berpengalaman",
      icon: <Award size={28} className="text-blue-600" />,
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat py-24"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1555597673-b21d5c935865')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4 mt-12">
          INKAI Kota Tegal
        </h1>

        {/* Description */}
        <p className="text-base md:text-xl text-gray-200 font-medium max-w-2xl leading-relaxed">
          Karate-Ka INKAI senantiasa memiliki Integritas tinggi, Tangguh dan
          Rendah Hati.
        </p>

        {/* CTA */}
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <a
            href="#dojo"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Lihat Dojo
          </a>

          <a
            href="#berita"
            className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300"
          >
            Berita Terbaru
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-5xl mt-24">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="bg-white/80 backdrop-blur-md border border-white/60 p-6 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left flex flex-col justify-between group"
            >
              {/* Icon + Value */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                  {stat.icon}
                </div>

                <span className="text-3xl font-black text-gray-950 tracking-tight group-hover:text-blue-600 transition-colors">
                  {stat.value}
                </span>
              </div>

              {/* Text */}
              <div>
                <h3 className="text-base font-bold text-gray-950 mb-1">
                  {stat.label}
                </h3>

                <p className="text-xs text-gray-500 leading-normal">
                  {stat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
