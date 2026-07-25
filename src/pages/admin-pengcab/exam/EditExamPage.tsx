import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import ExamForm from "@/components/exam/ExamForm";
import type { Exam } from "@/types/exam";
import { getExamById } from "@/services/examService";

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
