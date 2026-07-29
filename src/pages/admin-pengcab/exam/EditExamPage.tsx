import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import ExamForm from "@/components/exam/ExamForm";
import type { Exam } from "@/types/exam";
import { getExamById } from "@/services/examService";
import { ArrowLeft } from "lucide-react";

export default function EditExamPage() {
  const { id } = useParams();

  const [loading, setLoading] = useState(true);
  const [exam, setExam] = useState<Exam | null>(null);

  useEffect(() => {
    const fetchExam = async () => {
      try {
        const response = await getExamById(id!);

        setExam(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchExam();
  }, [id]);

  if (loading) {
    return (
      <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center">
        Memuat data ujian...
      </div>
    );
  }

  if (!exam) {
    return (
      <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center">
        Data ujian tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {" "}
      {/* Back */}
      <Link
        to="/pusat/ujian"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Kembali
      </Link>
      <div>
        <h1 className="text-2xl font-bold">Edit Ujian</h1>

        <p className="text-sm text-gray-500">Perbarui informasi ujian.</p>
      </div>
      <ExamForm
        type="edit"
        examId={exam.examId}
        initialData={{
          title: exam.title,
          semester: exam.semester,
          year: exam.year,
          location: exam.location,
          examDate: exam.examDate,
          status: exam.status,
          registrationStart: exam.registrationStart,
          registrationEnd: exam.registrationEnd,
        }}
      />
    </div>
  );
}
