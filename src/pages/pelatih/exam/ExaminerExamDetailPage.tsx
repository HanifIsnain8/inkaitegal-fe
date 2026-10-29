import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  GraduationCap,
  ClipboardList,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import {
  getExamById,
  getExamParticipants,
  assessParticipant,
} from "@/services/examService";
import type { Exam, ExamParticipant } from "@/types/exam";

import Badge from "@/components/ui/Badge";
import Table from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import BeltBadge from "@/components/ui/BeltBadge";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import AssessModal from "@/components/exam/AssessModal";
import { toast } from "sonner";

// Helper untuk Badge Label Bahasa Indonesia
const getStatusLabel = (status: Exam["status"]) => {
  switch (status) {
    case "OPEN":
      return "Dibuka";
    case "CLOSED":
      return "Ditutup";
    case "FINISHED":
      return "Selesai";
    default:
      return "Draft";
  }
};

const SEMESTER_LABELS: Record<string, string> = {
  SEMESTER_ONE: "Semester 1",
  SEMESTER_TWO: "Semester 2",
};

export default function ExaminerExamDetailPage() {
  const { id: examId } = useParams();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [exam, setExam] = useState<Exam | null>(null);
  const [participants, setParticipants] = useState<ExamParticipant[]>([]);
  const [selectedParticipant, setSelectedParticipant] =
    useState<ExamParticipant | null>(null);

  // Fetch detail Ujian & Daftar Peserta
  const fetchData = async () => {
    if (!examId || !user) return;

    try {
      setLoading(true);

      // 1. Ambil Data Ujian
      const examResponse = await getExamById(examId);
      setExam(examResponse.data);

      // 2. Ambil Peserta Ujian
      const participantResponse = await getExamParticipants(
        examId,
        undefined,
        1,
        1000,
      );
      const participantItems =
        participantResponse.data?.items || participantResponse.data || [];
      setParticipants(participantItems);
    } catch (err) {
      console.error("Error fetching exam details:", err);
      toast.error("Gagal mengambil data detail ujian.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [examId, user]);

  // Handle Submit Form Modal Penilaian
  const handleSubmitAssessment = async (data: {
    status: "PASSED" | "FAILED";
    targetBelt?: string;
    kihonScore: number;
    kataScore: number;
    kumiteScore: number;
  }) => {
    if (!selectedParticipant) return;

    try {
      await assessParticipant(selectedParticipant.participantId, data);
      toast.success(
        `Nilai untuk ${selectedParticipant.karateka?.name} berhasil disimpan!`,
      );
      fetchData(); // Refresh data setelah simpan
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data?.message || "Gagal menyimpan penilaian.");
      throw err;
    }
  };

  // Definition Columns persis sesuai style ExamParticipantTable
  const columns = [
    {
      header: "No",
      render: (_: ExamParticipant, index: number) => (
        <span className="text-sm font-medium text-gray-700">{index + 1}</span>
      ),
    },
    {
      header: "Nama Lengkap",
      align: "left" as const,
      render: (p: ExamParticipant) => (
        <span className="font-semibold text-gray-900">{p.karateka?.name}</span>
      ),
    },
    {
      header: "Asal Dojo",
      render: (p: ExamParticipant) =>
        p.dojo?.dojoName || (p as any).karateka?.dojo?.name || "-",
    },
    {
      header: "Sabuk Asal",
      render: (p: ExamParticipant) => <BeltBadge belt={p.currentBelt} />,
    },
    {
      header: "Sabuk Baru",
      render: (p: ExamParticipant) =>
        p.targetBelt ? (
          <BeltBadge belt={p.targetBelt} />
        ) : (
          <span className="text-gray-400">-</span>
        ),
    },
    {
      header: "Penguji",
      render: (p: ExamParticipant) =>
        p.examiner ? (
          <span className="font-semibold text-gray-900">{p.examiner.name}</span>
        ) : (
          <span className="text-xs text-amber-600 italic">
            Belum ditentukan
          </span>
        ),
    },
    {
      header: "Nilai",
      render: (p: ExamParticipant) => {
        const hasScores =
          p.kihonScore !== null &&
          p.kataScore !== null &&
          p.kumiteScore !== null &&
          p.kihonScore !== undefined &&
          p.kataScore !== undefined &&
          p.kumiteScore !== undefined;

        if (!hasScores) {
          return (
            <span className="text-xs text-gray-400 italic">Belum dinilai</span>
          );
        }

        return (
          <div className="flex flex-col gap-1 text-xs font-mono">
            <span className="text-gray-600">
              K:{p.kihonScore} | K:{p.kataScore} | K:{p.kumiteScore}
            </span>
          </div>
        );
      },
    },
    {
      header: "Status",
      render: (p: ExamParticipant) => (
        <>
          {p.status === "PASSED" ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-full">
              <CheckCircle2 size={12} /> Lulus
            </span>
          ) : p.status === "FAILED" ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 bg-red-50 px-2.5 py-1 rounded-full">
              <XCircle size={12} /> Gagal
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
              <Clock size={12} /> Terdaftar
            </span>
          )}
        </>
      ),
    },
    {
      header: "Aksi",
      render: (p: ExamParticipant) => {
        if (exam?.status === "FINISHED") {
          return <span className="text-xs text-gray-400 italic">Selesai</span>;
        }

        const isAssessed = p.status === "PASSED" || p.status === "FAILED";
        return (
          <Button
            size="sm"
            variant={isAssessed ? "edit" : "primary"}
            onClick={() => setSelectedParticipant(p)}
            className="text-xs flex items-center gap-1"
          >
            {isAssessed ? "Edit" : "Penilaian"}
          </Button>
        );
      },
    },
  ];

  if (loading) {
    return (
      <LoadingSpinner className="h-screen flex items-center justify-center" />
    );
  }

  if (!exam) {
    return (
      <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center text-gray-500">
        Data ujian tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* TOMBOL KEMBALI */}
      <Link
        to="/pelatih/ujian"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Kembali
      </Link>

      {/* HEADER CARD */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-700 to-cyan-600 p-8 text-white shadow-sm">
        <div className="space-y-4">
          <Badge
            variant={
              exam.status === "OPEN"
                ? "success"
                : exam.status === "CLOSED"
                  ? "danger"
                  : "warning"
            }
          >
            {getStatusLabel(exam.status)}
          </Badge>

          <h1 className="text-3xl font-black">{exam.title}</h1>

          <div className="flex flex-wrap gap-6 text-blue-100 text-sm">
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-blue-200" />
              {exam.location}
            </div>

            <div className="flex items-center gap-2">
              <CalendarDays size={18} className="text-blue-200" />
              {new Date(exam.examDate).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>
          </div>
        </div>
      </div>

      {/* INFO CARDS */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <GraduationCap size={18} />
            <span className="font-semibold text-sm">Semester</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900">
            {SEMESTER_LABELS[exam.semester] || exam.semester}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <ClipboardList size={18} />
            <span className="font-semibold text-sm">Tahun</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900">{exam.year}</h3>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col justify-between">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
            Registrasi Dibuka
          </p>
          <h3 className="font-semibold text-gray-800">
            {new Date(exam.registrationStart).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </h3>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col justify-between">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
            Registrasi Ditutup
          </p>
          <h3 className="font-semibold text-gray-800">
            {new Date(exam.registrationEnd).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </h3>
        </div>
      </div>

      {/* TABEL PENILAIAN PESERTA */}
      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden p-6 space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Daftar Penilaian Peserta
          </h2>
          <p className="text-sm text-slate-500">
            Pilih peserta untuk memasukkan atau memperbarui nilai ujian.
          </p>
        </div>

        <Table
          data={participants}
          columns={columns}
          keyExtractor={(p) => p.participantId}
        />
      </div>

      {/* MODAL PENILAIAN */}
      {selectedParticipant && (
        <AssessModal
          isOpen={!!selectedParticipant}
          onClose={() => setSelectedParticipant(null)}
          onSubmit={handleSubmitAssessment}
          participantName={selectedParticipant.karateka?.name || "Peserta"}
          currentBelt={selectedParticipant.currentBelt}
          initialData={{
            status: selectedParticipant.status,
            targetBelt: selectedParticipant.targetBelt,
            kihonScore: selectedParticipant.kihonScore,
            kataScore: selectedParticipant.kataScore,
            kumiteScore: selectedParticipant.kumiteScore,
            note: selectedParticipant.note,
          }}
        />
      )}
    </div>
  );
}
