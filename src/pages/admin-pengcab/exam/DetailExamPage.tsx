import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  CheckCheck,
  Download,
  GraduationCap,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { toast } from "sonner";
import AssessModal from "@/components/exam/AssessModal";
import ExamParticipantTable from "@/components/exam/ExamParticipantTable";
import Pagination from "@/components/ui/Pagination";
import { getAllDojo } from "@/services/dojoService";
import {
  assessParticipant,
  getExamById,
  getExamParticipants,
  updateExam,
} from "@/services/examService";
import type { Exam } from "@/types/exam";
import type { PaginationData } from "@/types/pagination";
import { getStatusLabel } from "@/utils/karateka";
import { exportExamResultExcel } from "@/utils/exportExamResultExcel";
import { Input } from "@/components/ui/Input";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

const SEMESTER_LABELS: Record<string, string> = {
  SEMESTER_ONE: "Semester 1",
  SEMESTER_TWO: "Semester 2",
};

export default function DetailExamPage() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(false);
  const [finishLoading, setFinishLoading] = useState(false);

  // State Exam & Data
  const [exam, setExam] = useState<Exam | null>(null);
  const [participants, setParticipants] = useState<any[]>([]);
  const [dojos, setDojos] = useState<any[]>([]);

  // State Pagination & Filter
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);
  const [search, setSearch] = useState("");
  const [selectedDojoId, setSelectedDojoId] = useState("");

  // State Modal Penilaian
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeParticipant, setActiveParticipant] = useState<any>(null);

  // State Confirm Dialog Selesaikan Ujian
  const [isConfirmFinishOpen, setIsConfirmFinishOpen] = useState(false);

  // Initial Load (Detail Ujian & List Dojo)
  const fetchInitialData = async () => {
    if (!id) return;
    try {
      const [examRes, dojoRes] = await Promise.all([
        getExamById(id),
        getAllDojo(),
      ]);
      setExam(examRes.data);
      setDojos(dojoRes.data.items || dojoRes.data);
    } catch (err) {
      console.error(err);
      toast.error("Gagal memuat data detail ujian.");
    }
  };

  // Fetch Participants
  const fetchParticipants = async () => {
    if (!id) return;
    try {
      setTableLoading(true);
      const response = await getExamParticipants(
        id,
        selectedDojoId || undefined,
        page,
        10,
      );

      setParticipants(response.data.items || []);
      setPagination(response.data.pagination || null);
    } catch (err) {
      console.error(err);
      toast.error("Gagal memuat daftar peserta.");
    } finally {
      setTableLoading(false);
    }
  };

  // First Load
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await fetchInitialData();
      setLoading(false);
    };
    init();
  }, [id]);

  // Refetch participants saat page / filter berubah
  useEffect(() => {
    fetchParticipants();
  }, [id, page, selectedDojoId]);

  // Reset ke halaman 1 jika filter dojo berubah
  const handleDojoChange = (dojoId: string) => {
    setSelectedDojoId(dojoId);
    setPage(1);
  };

  // Filter lokal untuk nama peserta
  const filteredParticipants = participants.filter((p) =>
    p.karateka?.name?.toLowerCase().includes(search.toLowerCase()),
  );

  // Handler Penilaian (Juga mereset / update data summary exam)
  const handleAssessSubmit = async (data: {
    status: "PASSED" | "FAILED";
    targetBelt?: string;
    kihonScore: number;
    kataScore: number;
    kumiteScore: number;
  }) => {
    try {
      if (!activeParticipant) return;

      await assessParticipant(activeParticipant.participantId, data);

      toast.success(
        `Penilaian untuk ${activeParticipant.karateka.name} berhasil disimpan.`,
      );

      await Promise.all([fetchParticipants(), fetchInitialData()]);
    } catch (err) {
      console.error(err);
      toast.error("Gagal menyimpan penilaian.");
    }
  };

  // Handler untuk membuka dialog konfirmasi selesaikan ujian
  const handleOpenFinishConfirm = () => {
    if (!exam) return;
    setIsConfirmFinishOpen(true);
  };

  // Handler Eksekusi Status Ujian FINISHED
  const handleSetFinished = async () => {
    if (!exam || !id) return;

    try {
      setFinishLoading(true);
      await updateExam(id, {
        ...exam,
        status: "FINISHED",
      });

      toast.success("Ujian telah diselesaikan.");
      setIsConfirmFinishOpen(false);
      await Promise.all([fetchInitialData(), fetchParticipants()]);
    } catch (err) {
      console.error(err);
      toast.error("Gagal mengupdate status ujian.");
    } finally {
      setFinishLoading(false);
    }
  };

  // Handler Export Excel
  const handleExportExcel = async () => {
    if (!exam || !id) {
      toast.warning("Data ujian tidak ditemukan.");
      return;
    }

    try {
      toast.info("Sedang menyiapkan data rekap hasil ujian...");

      const allParticipantsResponse = await getExamParticipants(
        id,
        selectedDojoId || undefined,
        1,
        10000,
      );

      const allParticipants = allParticipantsResponse.data.items;

      if (!allParticipants || allParticipants.length === 0) {
        toast.warning("Tidak ada data peserta untuk diexport.");
        return;
      }

      const success = exportExamResultExcel(exam, allParticipants);

      if (success) {
        toast.success("Rekap hasil ujian berhasil diunduh.");
      } else {
        toast.error("Gagal mengeksport data.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Gagal mengambil seluruh data untuk export.");
    }
  };

  const isAllAssessed =
    (exam?.summary?.totalParticipants ?? 0) > 0 &&
    (exam?.summary?.pendingCount ?? 1) === 0;

  if (loading) {
    return (
      <LoadingSpinner className="h-screen flex items-center justify-center" />
    );
  }

  if (!exam) {
    return (
      <div className="bg-white rounded-3xl border p-10 text-center">
        Data ujian tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Link
        to="/pusat/ujian"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Kembali ke List Ujian
      </Link>

      {/* HEADER CARD */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 p-8 text-white">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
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
            <div className="flex flex-wrap gap-6 text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin size={18} /> {exam.location}
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays size={18} />
                {new Date(exam.examDate).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap size={18} />
                <h3>{SEMESTER_LABELS[exam.semester] || exam.semester}</h3>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={handleOpenFinishConfirm}
              isLoading={finishLoading}
              disabled={exam.status === "FINISHED" || !isAllAssessed}
              className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CheckCheck size={18} /> Selesaikan Ujian
            </Button>

            <Button
              onClick={handleExportExcel}
              disabled={exam.status !== "FINISHED"}
              className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download size={18} /> Export Excel
            </Button>
          </div>
        </div>
      </div>

      {/* METRICS CARDS */}
      <div className="grid md:grid-cols-4 gap-5 mb-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Pendaftar</p>
          <h3 className="text-2xl font-black mt-1 text-gray-900">
            {exam?.summary?.totalParticipants ?? 0} Orang
          </h3>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Belum Dinilai</p>
          <h3 className="text-2xl font-black mt-1 text-amber-600">
            {exam?.summary?.pendingCount ?? 0} Orang
          </h3>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Lulus</p>
          <h3 className="text-2xl font-black mt-1 text-emerald-600">
            {exam?.summary?.passedCount ?? 0} Orang
          </h3>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Gagal</p>
          <h3 className="text-2xl font-black mt-1 text-rose-600">
            {exam?.summary?.failedCount ?? 0} Orang
          </h3>
        </div>
      </div>

      {/* FILTER & DATA TABLE */}
      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
        <div className="p-8 pb-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold">Daftar Penilaian Peserta</h2>
              <p className="text-sm text-gray-500 mt-1">
                Gunakan filter untuk menyaring per dojo dan berikan hasil ujian.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Input
                placeholder="Cari nama peserta..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <div className="w-full sm:w-56">
                <Select
                  value={selectedDojoId}
                  onChange={(e) => handleDojoChange(e.target.value)}
                >
                  <option value="">Semua Dojo</option>
                  {dojos.map((dojo) => (
                    <option key={dojo.dojoId} value={dojo.dojoId}>
                      {dojo.dojoName}
                    </option>
                  ))}
                </Select>
              </div>
            </div>
          </div>

          <ExamParticipantTable
            participants={filteredParticipants}
            loading={tableLoading}
            currentPage={page}
            limit={pagination?.limit ?? 10}
            onAssess={(p) => {
              setActiveParticipant(p);
              setIsModalOpen(true);
            }}
            examStatus={exam.status}
          />
        </div>

        {/* PAGINATION BAR */}
        {pagination && pagination.totalItems > 0 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50/50">
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={setPage}
              totalItems={pagination.totalItems}
              itemsPerPage={pagination.limit}
            />
          </div>
        )}
      </div>

      {/* RENDER MODAL PENILAIAN */}
      {activeParticipant && (
        <AssessModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setActiveParticipant(null);
          }}
          onSubmit={handleAssessSubmit}
          participantName={activeParticipant.karateka.name}
          currentBelt={activeParticipant.currentBelt}
          initialData={{
            status: activeParticipant.status,
            targetBelt: activeParticipant.targetBelt,
            kihonScore: activeParticipant.kihonScore,
            kataScore: activeParticipant.kataScore,
            kumiteScore: activeParticipant.kumiteScore,
          }}
        />
      )}

      {/* CONFIRM DIALOG SELESAIKAN UJIAN */}
      <ConfirmDialog
        open={isConfirmFinishOpen}
        title="Selesaikan Ujian"
        description={`Apakah Anda yakin ingin menyelesaikan ujian "${exam?.title}"? Setelah diselesaikan, Hasil ujian tidak dapat diubah.`}
        confirmText={finishLoading ? "Memproses..." : "Selesaikan"}
        cancelText="Batal"
        onConfirm={handleSetFinished}
        onCancel={() => setIsConfirmFinishOpen(false)}
      />
    </div>
  );
}
