import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";
import CompetitionForm from "@/components/competition/CompetitionForm";
import { useAuth } from "@/context/AuthContext";
import { getCompetitionById } from "@/services/competitionService";
import type { Competition } from "@/types/competition";

export default function MemberEditCompetitionPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();

  const karatekaId = user?.karateka?.karatekaId;

  const [competition, setCompetition] = useState<Competition | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompetition = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const data = await getCompetitionById(id);
        setCompetition(data);
      } catch (error: any) {
        console.error("Gagal mengambil data kompetisi:", error);
        toast.error("Data kompetisi tidak ditemukan");
        navigate("/anggota/kompetisi");
      } finally {
        setLoading(false);
      }
    };

    fetchCompetition();
  }, [id, navigate]);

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

      {/* Form Container */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-12 gap-3 text-gray-400">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <p className="text-sm">Memuat data kompetisi...</p>
        </div>
      ) : (
        <CompetitionForm
          karatekaId={karatekaId}
          competition={competition}
          onSuccess={() => navigate("/anggota/kompetisi")}
        />
      )}
    </div>
  );
}
