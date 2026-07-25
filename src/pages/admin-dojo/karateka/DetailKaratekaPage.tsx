import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { Button } from "@/components/ui/Button";
import CompetitionModal from "@/components/competition/CompetitionModal";
import {
  getAttendancesByKaratekaId,
  getKaratekaById,
  getTrainingLedByKaratekaId,
  updateKaratekaStatus,
} from "@/services/karatekaService";
import {
  getAllCompetition,
  deleteCompetition,
} from "@/services/competitionService";
import type { Karateka } from "@/types/karateka";
import type { Competition } from "@/types/competition";
import type { KaratekaAttendance } from "@/types/attendance";
import type { TrainingLed } from "@/types/training";
import CompetitionTable from "@/components/competition/CompetitionTable";
import AttendanceTable from "@/components/attendances/AtendancesTable";
import type { PaginationData } from "@/types/pagination";
import Pagination from "@/components/ui/Pagination";
import TrainingLedTable from "@/components/training/TrainingLedTable";
import MonthYearFilter from "@/components/ui/MonthYearFilter";
import KaratekaProfileCard from "@/components/karateka/KaratekaProfileCard";

export default function DetailKaratekaPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [karateka, setKarateka] = useState<Karateka | null>(null);
  const [loading, setLoading] = useState(true);
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [attendances, setAttendances] = useState<KaratekaAttendance[]>([]);
  const [trainingsLed, setTrainingsLed] = useState<TrainingLed[]>([]);
  const [openCompetitionModal, setOpenCompetitionModal] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "competition" | "attendance" | "teaching"
  >("competition");
  const [selectedCompetition, setSelectedCompetition] =
    useState<Competition | null>(null);
  const [selectedDeleteCompetition, setSelectedDeleteCompetition] =
    useState<Competition | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [openDeleteCompetitionDialog, setOpenDeleteCompetitionDialog] =
    useState(false);
  const [pageAttendances, setPageAttendances] = useState(1);
  const [paginationAttendances, setPaginationAttendances] =
    useState<PaginationData | null>(null);
  const [pageTrainings, setPageTrainings] = useState(1);
  const [paginationTrainings, setPaginationTrainings] =
    useState<PaginationData | null>(null);
  const [attendanceMonth, setAttendanceMonth] = useState<number | undefined>();
  const [attendanceYear, setAttendanceYear] = useState<number | undefined>();
  const [teachingMonth, setTeachingMonth] = useState<number | undefined>();
  const [teachingYear, setTeachingYear] = useState<number | undefined>();
  const [pageCompetitions, setPageCompetitions] = useState(1);
  const [paginationCompetitions, setPaginationCompetitions] =
    useState<PaginationData | null>(null);

  const fetchKaratekaCompetitions = async () => {
    try {
      const competitionResponse = await getAllCompetition(
        pageCompetitions,
        10,
        id,
      );
      setCompetitions(competitionResponse.data.items);
      setPaginationCompetitions(competitionResponse.data.pagination);
    } catch (error) {
      console.error(error);
    }
  };

  const handleToggleStatus = async () => {
    if (!karateka) return;
    try {
      await updateKaratekaStatus(
        karateka.karatekaId,
        karateka.status === "ACTIVE" ? "INACTIVE" : "ACTIVE",
      );
      const response = await getKaratekaById(karateka.karatekaId);
      setKarateka(response);
      setOpenDialog(false);
    } catch (error) {
      console.error(error);
    }
  };

  const handleEditCompetition = (competition: Competition) => {
    setSelectedCompetition(competition);
    setOpenCompetitionModal(true);
  };

  const handleDeleteCompetition = (competition: Competition) => {
    setSelectedDeleteCompetition(competition);
    setOpenDeleteCompetitionDialog(true);
  };

  const confirmDeleteCompetition = async () => {
    if (!selectedDeleteCompetition) return;
    try {
      await deleteCompetition(selectedDeleteCompetition.competitionId);
      await fetchKaratekaCompetitions();
      setOpenDeleteCompetitionDialog(false);
      setSelectedDeleteCompetition(null);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchAttendances = async () => {
    try {
      const response = await getAttendancesByKaratekaId(
        id!,
        pageAttendances,
        10,
        attendanceMonth ? String(attendanceMonth) : undefined,
        attendanceYear ? String(attendanceYear) : undefined,
      );
      setAttendances(response.data.items);
      setPaginationAttendances(response.data.pagination);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchTrainingLed = async () => {
    try {
      const response = await getTrainingLedByKaratekaId(
        id!,
        pageTrainings,
        10,
        teachingMonth ? String(teachingMonth) : undefined,
        teachingYear ? String(teachingYear) : undefined,
      );
      setTrainingsLed(response.data.items);
      setPaginationTrainings(response.data.pagination);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const fetchKarateka = async () => {
      try {
        const response = await getKaratekaById(id!);
        setKarateka(response);
        await fetchAttendances();
        await fetchKaratekaCompetitions();
        if (response.role === "COACH") {
          await fetchTrainingLed();
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchKarateka();
  }, [id]);

  useEffect(() => {
    fetchKaratekaCompetitions();
  }, [pageCompetitions]);

  useEffect(() => {
    if (
      (attendanceMonth && !attendanceYear) ||
      (!attendanceMonth && attendanceYear)
    ) {
      return;
    }
    if (!id) return;
    fetchAttendances();
  }, [id, pageAttendances, attendanceMonth, attendanceYear]);

  useEffect(() => {
    if ((teachingMonth && !teachingYear) || (!teachingMonth && teachingYear)) {
      return;
    }
    if (karateka?.role === "COACH" && karateka?.karatekaId) {
      fetchTrainingLed();
    }
  }, [id, pageTrainings, teachingMonth, teachingYear]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-5 w-20 bg-gray-200 rounded" />
        <div className="h-32 bg-gray-100 rounded-3xl" />
        <div className="h-48 bg-gray-100 rounded-3xl" />
      </div>
    );
  }

  if (!karateka) {
    return (
      <div className="text-center py-16 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
        <p className="text-gray-500 font-medium">Anggota tidak ditemukan.</p>
        <Link
          to="/dojo/anggota"
          className="text-sm text-blue-600 hover:underline mt-2 inline-block"
        >
          Kembali ke daftar anggota
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Link
        to="/dojo/anggota"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Kembali
      </Link>

      <KaratekaProfileCard
        karateka={karateka}
        onEdit={() => navigate(`/dojo/anggota/edit/${karateka.karatekaId}`)}
        onToggleStatus={() => setOpenDialog(true)}
      />

      <div className="bg-white rounded-3xl border border-gray-100 p-2 shadow-sm">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("competition")}
            className={`px-4 py-2 rounded-xl font-medium transition ${
              activeTab === "competition"
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Kompetisi
          </button>

          {karateka.role === "COACH" ? (
            <button
              onClick={() => setActiveTab("teaching")}
              className={`px-4 py-2 rounded-xl font-medium transition ${
                activeTab === "teaching"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Riwayat Melatih
            </button>
          ) : (
            <button
              onClick={() => setActiveTab("attendance")}
              className={`px-4 py-2 rounded-xl font-medium transition ${
                activeTab === "attendance"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Riwayat Latihan
            </button>
          )}
        </div>
      </div>

      {activeTab === "competition" && (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold">Riwayat Kompetisi</h2>
            <Button onClick={() => setOpenCompetitionModal(true)}>
              Tambah Kompetisi
            </Button>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <CompetitionTable
              competitions={competitions}
              currentPage={paginationCompetitions?.page ?? 1}
              limit={paginationCompetitions?.limit ?? 10}
              onEdit={handleEditCompetition}
              onDelete={handleDeleteCompetition}
            />
            <div className="p-6 border-t border-gray-100">
              <Pagination
                currentPage={paginationCompetitions?.page ?? 1}
                totalPages={paginationCompetitions?.totalPages ?? 1}
                onPageChange={setPageCompetitions}
                totalItems={paginationCompetitions?.totalItems ?? 0}
                itemsPerPage={paginationCompetitions?.limit ?? 10}
              />
            </div>
          </div>
        </div>
      )}

      {activeTab === "attendance" && (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-bold">
                {attendanceMonth && attendanceYear
                  ? "Riwayat Latihan"
                  : "10 Latihan Terakhir"}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {attendanceMonth && attendanceYear
                  ? "Menampilkan riwayat latihan berdasarkan filter bulan dan tahun."
                  : "Menampilkan riwayat latihan terbaru anggota."}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <MonthYearFilter
                month={attendanceMonth}
                year={attendanceYear}
                onMonthChange={(m) => {
                  setPageAttendances(1);
                  setAttendanceMonth(m);
                }}
                onYearChange={(y) => {
                  setPageAttendances(1);
                  setAttendanceYear(y);
                }}
              />
              {(attendanceMonth || attendanceYear) && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setPageAttendances(1);
                    setAttendanceMonth(undefined);
                    setAttendanceYear(undefined);
                  }}
                >
                  Reset
                </Button>
              )}
            </div>
          </div>

          <AttendanceTable attendances={attendances} />

          {paginationAttendances && (
            <div className="p-6 border-t border-gray-100">
              <Pagination
                currentPage={paginationAttendances.page}
                totalPages={paginationAttendances.totalPages}
                onPageChange={setPageAttendances}
                totalItems={paginationAttendances.totalItems}
                itemsPerPage={paginationAttendances.limit}
              />
            </div>
          )}
        </div>
      )}

      {activeTab === "teaching" && (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-bold">
                {teachingMonth && teachingYear
                  ? "Riwayat Melatih"
                  : "10 Latihan Terakhir Di-latih"}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {teachingMonth && teachingYear
                  ? "Menampilkan riwayat melatih berdasarkan filter bulan dan tahun."
                  : "Menampilkan riwayat melatih terbaru anggota."}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <MonthYearFilter
                month={teachingMonth}
                year={teachingYear}
                onMonthChange={(m) => {
                  setPageTrainings(1);
                  setTeachingMonth(m);
                }}
                onYearChange={(y) => {
                  setPageTrainings(1);
                  setTeachingYear(y);
                }}
              />
              {(teachingMonth || teachingYear) && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setPageTrainings(1);
                    setTeachingMonth(undefined);
                    setTeachingYear(undefined);
                  }}
                >
                  Reset
                </Button>
              )}
            </div>
          </div>

          <TrainingLedTable trainings={trainingsLed} />

          {paginationTrainings && (
            <div className="p-6 border-t border-gray-100">
              <Pagination
                currentPage={paginationTrainings.page}
                totalPages={paginationTrainings.totalPages}
                onPageChange={setPageTrainings}
                totalItems={paginationTrainings.totalItems}
                itemsPerPage={paginationTrainings.limit}
              />
            </div>
          )}
        </div>
      )}

      <CompetitionModal
        open={openCompetitionModal}
        karatekaId={karateka.karatekaId}
        competition={selectedCompetition}
        onClose={() => {
          setOpenCompetitionModal(false);
          setSelectedCompetition(null);
        }}
        onSuccess={fetchKaratekaCompetitions}
      />

      <ConfirmDialog
        open={openDialog}
        title={
          karateka.status === "ACTIVE"
            ? "Nonaktifkan Anggota"
            : "Aktifkan Anggota"
        }
        description={
          karateka.status === "ACTIVE"
            ? `Apakah yakin ingin menonaktifkan ${karateka.name}?`
            : `Apakah yakin ingin mengaktifkan ${karateka.name}?`
        }
        confirmText={karateka.status === "ACTIVE" ? "Nonaktifkan" : "Aktifkan"}
        cancelText="Batal"
        danger={karateka.status === "ACTIVE"}
        onConfirm={handleToggleStatus}
        onCancel={() => setOpenDialog(false)}
      />

      <ConfirmDialog
        open={openDeleteCompetitionDialog}
        title="Hapus Kompetisi"
        description={`Apakah yakin ingin menghapus kompetisi "${selectedDeleteCompetition?.competitionName}"?`}
        confirmText="Hapus"
        cancelText="Batal"
        danger
        onConfirm={confirmDeleteCompetition}
        onCancel={() => {
          setOpenDeleteCompetitionDialog(false);
          setSelectedDeleteCompetition(null);
        }}
      />
    </div>
  );
}
