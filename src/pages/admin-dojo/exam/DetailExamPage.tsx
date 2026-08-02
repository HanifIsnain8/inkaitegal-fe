import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  GraduationCap,
  ClipboardList,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getExamById, getExamParticipants } from "@/services/examService";
import { getAllKarateka } from "@/services/karatekaService";
import type { Exam } from "@/types/exam";
import type { Karateka } from "@/types/karateka";

import Badge from "@/components/ui/Badge";
import ExamParticipantList from "@/components/exam/ExamParticipantList";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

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

export default function ExamDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [exam, setExam] = useState<Exam | null>(null);
  const [students, setStudents] = useState<Karateka[]>([]);
  const [participants, setParticipants] = useState<any[]>([]);
  const [selectedParticipants, setSelectedParticipants] = useState<string[]>(
    [],
  );
  const [registeredIds, setRegisteredIds] = useState<string[]>([]);

  // Mengambil ID Dojo untuk mempermudah pengecekan dependensi
  const dojoId = user?.dojo?.dojoId;

  const fetchData = async () => {
    if (!id || !dojoId) return;

    try {
      setLoading(true);

      // Ambil Data Ujian
      const examResponse = await getExamById(id);
      setExam(examResponse.data);

      // Ambil Semua Karateka di Dojo ini
      const karatekaResponse = await getAllKarateka(
        1,
        1000,
        undefined,
        dojoId,
        "ACTIVE",
        "MEMBER",
      );
      setStudents(karatekaResponse.data.items);

      // Ambil Peserta Terdaftar (Menggunakan API /participants)
      const participantResponse = await getExamParticipants(
        id,
        dojoId,
        1,
        1000,
      );
      const participantItems = participantResponse.data.items;

      setParticipants(participantItems);
      setRegisteredIds(
        participantItems.map((item: any) => item.karateka.karatekaId),
      );
    } catch (err) {
      console.error("Error fetching exam details:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, dojoId]);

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
    <section className="space-y-6">
      <Link
        to="/dojo/ujian"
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

      {/* COMPONENT PARTICIPANTS */}
      <ExamParticipantList
        examId={exam.examId}
        examStatus={exam.status}
        students={students}
        participants={participants}
        selectedParticipants={selectedParticipants}
        setSelectedParticipants={setSelectedParticipants}
        registeredIds={registeredIds}
        setRegisteredIds={setRegisteredIds}
        onRefresh={fetchData} // Di-passing ke sini dengan aman sekarang!
      />
    </section>
  );
}
