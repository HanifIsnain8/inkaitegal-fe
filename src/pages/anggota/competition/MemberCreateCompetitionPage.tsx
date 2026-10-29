import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import CompetitionForm from "@/components/competition/CompetitionForm";
import { useAuth } from "@/context/AuthContext";

export default function MemberCreateCompetitionPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const karatekaId = user?.karateka?.karatekaId;

  if (!karatekaId) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
          <p className="text-gray-500">Data karateka tidak ditemukan.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          to="/anggota/kompetisi"
          className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Kembali
        </Link>
      </div>

      {/* Form */}
      <CompetitionForm
        karatekaId={karatekaId}
        onSuccess={() => navigate("/anggota/kompetisi")}
      />
    </div>
  );
}
