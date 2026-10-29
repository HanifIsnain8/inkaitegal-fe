import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  UserCheck,
  Newspaper,
  Trophy,
  CalendarDays,
  Clock,
  UserX,
  XCircle,
} from "lucide-react";
import {
  getAttendanceTrend,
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
import { getRoutePrefix } from "@/lib/route";

export default function DashboardDojoPage() {
  const { user } = useAuth();
  const routePrefix = getRoutePrefix(user?.role);
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState<DashboardDojo | null>(null);
  const [latestAchievements, setLatestAchievements] = useState<Competition[]>(
    [],
  );
  const [latestMembers, setLatestMembers] = useState<Karateka[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<number>(
    new Date().getMonth() + 1,
  );
  const [selectedYear, setSelectedYear] = useState<number>(
    new Date().getFullYear(),
  );
  const [chartData, setChartData] = useState<
    { label: string; totalAttendees: number }[]
  >([]);

  const status = user?.dojo?.dojoStatus;
  const isPending = status === "PENDING";
  const isRejected = status === "REJECTED";
  const isInactive = status === "INACTIVE";
  const isActive = status == "ACTIVE";

  useEffect(() => {
    const initDashboard = async () => {
      setLoading(true);
      const dojoId = user?.dojo?.dojoId;

      try {
        const [dashRes, achRes, memRes, trendRes] = await Promise.allSettled([
          getDashboardDojo(),
          dojoId ? getLastAchievement(dojoId) : Promise.reject("No Dojo ID"),
          dojoId ? getLastMember(dojoId) : Promise.reject("No Dojo ID"),
          getAttendanceTrend(
            selectedMonth,
            selectedYear,
            user?.role === "ADMIN_PENGCAB" ? undefined : dojoId,
          ),
        ]);

        if (dashRes.status === "fulfilled") {
          setDashboard(dashRes.value.data);
        }
        if (achRes.status === "fulfilled") {
          setLatestAchievements(achRes.value.data ?? []);
        }
        if (memRes.status === "fulfilled") {
          setLatestMembers(memRes.value.data ?? []);
        }
        if (trendRes.status === "fulfilled") {
          setChartData(trendRes.value.data.items);
        }
      } catch (error) {
        console.error("Gagal memuat data dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    initDashboard();
  }, [user?.dojo?.dojoId]);

  useEffect(() => {
    const loadTrend = async () => {
      try {
        const res = await getAttendanceTrend(
          selectedMonth,
          selectedYear,
          user?.role === "ADMIN_PENGCAB" ? undefined : user?.dojo?.dojoId,
        );

        setChartData(res.data.items);
      } catch (err) {
        console.error(err);
      }
    };

    loadTrend();
  }, [selectedMonth, selectedYear, user]);

  const stats = [
    {
      title: "Total Anggota Aktif",
      value: dashboard?.totalMember ?? 0,
      icon: Users,
    },
    {
      title: "Total Pelatih Aktif",
      value: dashboard?.totalCoach ?? 0,
      icon: UserCheck,
    },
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
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center animate-pulse text-gray-500 font-medium">
        Memuat dashboard...
      </div>
    );
  }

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
              Menunggu Verifikasi
            </h3>
            <p className="text-sm text-amber-700 mt-1">
              Data Anda saat ini sedang dalam proses pemeriksaan oleh Admin
              Pengcab. Harap tunggu hingga verifikasi selesai. Fitur utama akan
              dibuka setelah status Anda <strong>Aktif</strong>.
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
              Pendaftaran Anda ditolak oleh Admin. Cek email untuk informasi
              lebih lanjut.
            </p>
            <div className="mt-4">
              <Link
                to={`${routePrefix}/dashboard/pendaftaran/${user?.dojo?.dojoId}`}
                className="inline-flex items-center text-xs font-semibold bg-rose-600 text-white px-4 py-2 rounded-xl hover:bg-rose-700 transition"
              >
                Perbaiki Data →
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
              Dojo Nonaktif
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Status Dojo Anda saat ini dinonaktifkan. Silakan hubungi pengurus
              untuk aktivasi kembali.
            </p>
          </div>
        </div>
      )}

      {isActive && (
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-black text-gray-950">
              Dashboard Dojo
            </h1>
            <p className="text-gray-500 mt-1">
              Ringkasan aktivitas dan informasi dojo.
            </p>
          </div>

          {/* Kartu Statistik */}
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{item.title}</p>
                      <h2 className="text-xl font-black text-gray-950 mt-2">
                        {item.value}
                      </h2>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-700">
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
                    Jumlah karateka yang hadir per tanggal latihan bulan ini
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
          {/* Baris Anggota Terbaru & Prestasi Terbaru */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Anggota Terbaru */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-gray-900 tracking-tight">
                    Anggota Terbaru
                  </h2>
                  {latestMembers.length > 0 && (
                    <span className="px-2 py-0.5 text-xs font-medium text-emerald-600 bg-emerald-50 rounded-full">
                      Baru
                    </span>
                  )}
                </div>
                {latestMembers.length > 0 && (
                  <Link
                    to="/dojo/anggota"
                    className="text-sm text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                  >
                    Lihat Semua
                  </Link>
                )}
              </div>

              {latestMembers.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-gray-200 rounded-xl bg-gray-50/30">
                  <p className="text-sm font-medium text-gray-500">
                    Belum ada anggota baru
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
                        <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-600 border border-gray-200 group-hover:bg-white transition-colors uppercase">
                          {member.name.substring(0, 2)}
                        </div>
                        <p className="font-semibold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">
                          {member.name}
                        </p>
                      </div>
                      <BeltBadge belt={member.belt} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Prestasi Terbaru */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 tracking-tight mb-6">
                Prestasi Terbaru
              </h2>

              {latestAchievements.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-gray-200 rounded-xl bg-gray-50/30">
                  <p className="text-sm font-medium text-gray-500">
                    Belum ada prestasi terbaru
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
      )}
    </div>
  );
}
