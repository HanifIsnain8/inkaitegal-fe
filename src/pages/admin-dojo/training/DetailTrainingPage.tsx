import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Table from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import AttendanceStatusSelector from "@/components/training/AttendanceStatusSelector";
import { getTrainingById } from "@/services/trainingService";
import {
  getAttendancesByTrainingId,
  updateAttendances,
} from "@/services/attendanceService";
import type { Training } from "@/types/training";
import type { Attendance } from "@/types/attendance";
import { toast } from "sonner";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function DetailTrainingPage() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [training, setTraining] = useState<Training | null>(null);
  const [attendances, setAttendances] = useState<Attendance[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const trainingResponse = await getTrainingById(id!);

        setTraining(trainingResponse.data);

        const attendanceResponse = await getAttendancesByTrainingId(id!);

        setAttendances(attendanceResponse.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleStatusChange = (attendanceId: string, status: number) => {
    setAttendances((prev) =>
      prev.map((item) =>
        item.attendanceId === attendanceId ? { ...item, status } : item,
      ),
    );
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      await updateAttendances(
        id!,
        attendances.map((item) => ({
          attendanceId: item.attendanceId,
          status: item.status,
        })),
      );

      toast.success("Data latihan berhasil disimpan.");
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <LoadingSpinner className="h-screen flex items-center justify-center" />
    );
  }

  if (!training) {
    return (
      <div className="bg-white rounded-3xl p-10 text-center">
        Data latihan tidak ditemukan.
      </div>
    );
  }

  const belum = attendances.filter((x) => x.status === 0).length;
  const hadir = attendances.filter((x) => x.status === 1).length;
  const sakit = attendances.filter((x) => x.status === 2).length;
  const izin = attendances.filter((x) => x.status === 3).length;
  const alpha = attendances.filter((x) => x.status === 4).length;

  const columns = [
    {
      header: "No",
      render: (_: Attendance, index: number) => index + 1,
    },

    {
      header: "Nama",
      align: "left" as const,
      render: (item: Attendance) => item.karateka.name,
    },

    {
      header: "Status Kehadiran",
      render: (item: Attendance) => (
        <AttendanceStatusSelector
          value={item.status}
          onChange={(status) => handleStatusChange(item.attendanceId, status)}
        />
      ),
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Link
        to="/dojo/latihan"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Kembali
      </Link>

      {/* Info Training */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">{training.title}</h1>

        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <InfoItem
            label="Pelatih"
            value={training.coaches.map((coach) => coach.name).join(", ")}
          />

          <InfoItem label="Dojo" value={training.dojo.dojoName} />

          <InfoItem
            label="Waktu"
            value={`${new Date(training.trainingStart).toLocaleDateString(
              "id-ID",
              {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              },
            )}, ${new Date(training.trainingStart).toLocaleTimeString("id-ID", {
              hour: "2-digit",
              minute: "2-digit",
            })} - ${new Date(training.trainingEnd).toLocaleTimeString("id-ID", {
              hour: "2-digit",
              minute: "2-digit",
            })}`}
          />
        </div>
      </div>

      {/* Statistik */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCard title="Belum" value={belum} />
        <StatCard title="Hadir" value={hadir} />
        <StatCard title="Sakit" value={sakit} />
        <StatCard title="Izin" value={izin} />
        <StatCard title="Alpha" value={alpha} />
      </div>

      {/* Absensi */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold">Absensi Peserta</h2>

          <Button onClick={handleSave} isLoading={saving}>
            Simpan Absensi
          </Button>
        </div>

        <Table
          data={attendances}
          columns={columns}
          keyExtractor={(item) => item.attendanceId}
        />
      </div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
        {label}
      </span>

      <div className="font-semibold text-gray-800 break-words">{value}</div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center">
      <p className="text-sm text-gray-500">{title}</p>

      <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
    </div>
  );
}
