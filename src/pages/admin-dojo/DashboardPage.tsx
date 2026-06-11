import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, UserCheck, Newspaper, Trophy } from "lucide-react";
import {
  getDashboardDojo,
  getLastAchievement,
  getLastMember,
} from "@/services/dashboardService";
import type { DashboardDojo } from "@/types/dashboard";
import type { Competition } from "@/types/competition";
import { getAchievementLabel } from "@/utils/competition";
import { useAuth } from "@/context/AuthContext";
import type { Karateka } from "@/types/karateka";
import BeltBadge from "@/components/ui/BeltBadge";

export default function DashboardDojoPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState<DashboardDojo | null>(null);
  const [latestAchievements, setLatestAchievements] = useState<Competition[]>(
    [],
  );
  const [latestMembers, setLatestMembers] = useState<Karateka[]>([]);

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

  const fetchLatestAchievements = async () => {
    try {
      const response = await getLastAchievement(user?.dojo?.dojoId);

      setLatestAchievements(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLatestMembers = async () => {
    try {
      const response = await getLastMember(user?.dojo?.dojoId);

      setLatestMembers(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
    fetchLatestAchievements();
    fetchLatestMembers();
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

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
        Memuat dashboard...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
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
        {/* Anggota Terbaru */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-gray-900 tracking-tight">
                Anggota Terbaru
              </h2>
              {latestMembers && latestMembers.length > 0 && (
                <span className="px-2 py-0.5 text-xs font-medium text-emerald-600 bg-emerald-50 rounded-full">
                  Baru
                </span>
              )}
            </div>

            {latestMembers && latestMembers.length > 0 && (
              <Link
                to="/dojo/anggota"
                className="text-sm text-blue-600 font-semibold hover:text-blue-700 transition-colors"
              >
                Lihat Semua
              </Link>
            )}
          </div>

          {/* Kondisi Jika Data Belum Ada */}
          {!latestMembers || latestMembers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-gray-200 rounded-xl bg-gray-50/30">
              <p className="text-sm font-medium text-gray-500">
                Belum ada anggota baru
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Anggota yang baru bergabung akan muncul di sini.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {latestMembers.map((member, index) => (
                <div
                  key={member.karatekaId || index}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50/80 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    {/* Avatar Inisial Minimalis */}
                    <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-600 border border-gray-200 group-hover:bg-white transition-colors uppercase">
                      {member.name.substring(0, 2)}
                    </div>

                    <div>
                      <p className="font-semibold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">
                        {member.name}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <BeltBadge belt={member.belt} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Achievement */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 tracking-tight mb-6">
            Prestasi Terbaru
          </h2>

          {!latestAchievements || latestAchievements.length === 0 ? (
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

      {/* Latest News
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
      </div> */}
    </div>
  );
}
