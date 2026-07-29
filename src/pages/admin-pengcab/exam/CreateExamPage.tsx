import ExamForm from "@/components/exam/ExamForm";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function CreateExamPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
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
        <h1 className="text-2xl font-bold">Tambah Ujian</h1>

        <p className="text-sm text-gray-500">
          Tambahkan jadwal ujian kenaikan tingkat.
        </p>
      </div>

      <ExamForm type="create" />
    </div>
  );
}
