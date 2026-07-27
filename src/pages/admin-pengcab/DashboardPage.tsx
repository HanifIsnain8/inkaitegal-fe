import { Link } from "react-router-dom";
import {
  Building2,
  Users,
  UserCheck,
  Trophy,
  CalendarDays,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { DashboardPusat } from "@/types/dashboard";
import {
  getAttendanceTrend,
  getDashboardPusat,
  getLastAchievement,
} from "@/services/dashboardService";
import type { Dojo } from "@/types/dojo";
import { getAllDojo } from "@/services/dojoService";
import type { Competition } from "@/types/competition";
import { getAchievementLabel } from "@/utils/competition";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import MonthYearFilter from "@/components/ui/MonthYearFilter";

export default function DashboardPusatPage() {
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState<DashboardPusat | null>(null);
  const [latestAchievements, setlatestAchievements] = useState<Competition[]>(
    [],
  );
  const [topDojo, setTopDojo] = useState<Dojo[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<number>(
    new Date().getMonth() + 1,
  );
  const [selectedYear, setSelectedYear] = useState<number>(
    new Date().getFullYear(),
  );
  const [chartData, setChartData] = useState<
    { label: string; totalAttendees: number }[]
  >([]);

  const initDashboard = async () => {
    try {
      setLoading(true);

      const [dashboardRes, dojoRes, achievementRes] = await Promise.all([
        getDashboardPusat(),
        getAllDojo(1, 3),
        getLastAchievement(),
      ]);

      setDashboard(dashboardRes.data);
      setTopDojo(dojoRes.data.items);
      setlatestAchievements(achievementRes.data.slice(0, 3));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAttendanceTrend = async () => {
    try {
      const response = await getAttendanceTrend(selectedMonth, selectedYear);

      setChartData(response.data.items);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    initDashboard();
  }, []);

  useEffect(() => {
    fetchAttendanceTrend();
  }, [selectedMonth, selectedYear]);

  const stats = [
    {
      title: "Total Dojo Aktif",
      value: dashboard?.totalDojo ?? 0,
      icon: Building2,
    },
    {
      title: "Total Anggota Aktif",
      value: dashboard?.totalMember ?? 0,
      icon: Users,
    },
    {
      title: "Total Pelatih",
      value: dashboard?.totalCoach ?? 0,
      icon: UserCheck,
    },
    {
      title: "Total Prestasi",
      value: dashboard?.totalAchievement ?? 0,
      icon: Trophy,
    },
  ];

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center animate-pulse text-gray-500 font-medium">
        Memuat Dashboard...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-gray-950">
          Dashboard Inkai Tegal
        </h1>
        <p className="text-gray-500 mt-1">
          Ringkasan perkembangan prestasi dan anggota di wilayah Pengcab Tegal.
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

      {/* Grafik Tren Kehadiran Latihan */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <CalendarDays className="text-blue-600" size={20} />
            <div>
              <h2 className="text-lg font-bold text-gray-900 tracking-tight">
                Tren Kehadiran Latihan
              </h2>
              <p className="text-xs text-gray-400">
                Data kehadiran karateka di inkai cabang Tegal bulan ini
              </p>
            </div>
          </div>

          <MonthYearFilter
            month={selectedMonth}
            year={selectedYear}
            onMonthChange={(m) => m && setSelectedMonth(m)}
            onYearChange={(y) => y && setSelectedYear(y)}
          />
        </div>

        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#f3f4f6"
              />
              <XAxis
                dataKey="label"
                stroke="#9ca3af"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#9ca3af"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
              />
              <Tooltip
                cursor={{ fill: "#f8fafc" }}
                contentStyle={{
                  backgroundColor: "#fff",
                  borderRadius: "12px",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.05)",
                }}
                labelClassName="font-bold text-gray-900"
              />
              <Bar
                dataKey="totalAttendees"
                name="Karateka Hadir"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
                barSize={32}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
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
    </div>
  );
}
