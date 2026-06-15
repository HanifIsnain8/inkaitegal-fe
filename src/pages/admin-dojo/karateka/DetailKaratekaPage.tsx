import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, User, Phone } from "lucide-react";
import BeltBadge from "@/components/ui/BeltBadge";
import Badge from "@/components/ui/Badge";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { Button } from "@/components/ui/Button";
import CompetitionModal from "@/components/competition/CompetitionModal";
import {
  getAttendancesByKaratekaId,
  getKaratekaById,
  updateKaratekaStatus,
} from "@/services/karatekaService";
import {
  getAllCompetition,
  deleteCompetition,
} from "@/services/competitionService";
import type { Karateka } from "@/types/karateka";
import type { Competition } from "@/types/competition";
import type { KaratekaAttendance } from "@/types/attendance";
import InfoItem from "@/components/ui/InfoItem";
import { calculateAge } from "@/utils/date";
import CompetitionTable from "@/components/competition/CompetitionTable";
import AttendanceTable from "@/components/attendances/AtendancesTable";
import type { PaginationData } from "@/types/pagination";
import Pagination from "@/components/ui/Pagination";

export default function DetailKaratekaPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [karateka, setKarateka] = useState<Karateka | null>(null);
  const [loading, setLoading] = useState(true);
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [attendances, setAttendances] = useState<KaratekaAttendance[]>([]);
  const [openCompetitionModal, setOpenCompetitionModal] = useState(false);
  const [selectedCompetition, setSelectedCompetition] =
    useState<Competition | null>(null);
  const [selectedDeleteCompetition, setSelectedDeleteCompetition] =
    useState<Competition | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [openDeleteCompetitionDialog, setOpenDeleteCompetitionDialog] =
    useState(false);
  const [activeTab, setActiveTab] = useState<"competition" | "attendance">(
    "competition",
  );
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const totalTraining = attendances.length;
  const hadir = attendances.filter((item) => item.status === 1).length;
  const sakit = attendances.filter((item) => item.status === 2).length;
  const izin = attendances.filter((item) => item.status === 3).length;
  const alpha = attendances.filter((item) => item.status === 4).length;
  const attendancePercentage =
    totalTraining === 0 ? 0 : Math.round((hadir / totalTraining) * 100);
  const [pageCompetitions, setPageCompetitions] = useState(1);
  const [paginationCompetitions, setPaginationCompetitions] =
    useState<PaginationData | null>(null);

  const fetchKaratekaCompetitions = async () => {
    try {
      const competitionResponse = await getAllCompetition(
        pageCompetitions,
        5,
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
        String(month),
        String(year),
      );

      setAttendances(response.data);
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
    if (!id) return;

    fetchAttendances();
  }, [month, year]);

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
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors group"
      >
        <ArrowLeft
          size={16}
          className="transition-transform group-hover:-translate-x-0.5"
        />
        Kembali
      </Link>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Dojo */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold">
              {karateka.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .substring(0, 2)}
            </div>

            <h1 className="text-2xl font-extrabold text-gray-900 mt-4">
              {karateka.name}
            </h1>

            <div className="flex flex-wrap justify-center gap-2 mt-3">
              <BeltBadge belt={karateka.belt} />

              <Badge
                variant={karateka.role === "INSTRUCTOR" ? "info" : "success"}
              >
                {karateka.role === "INSTRUCTOR" ? "Pelatih" : "Murid"}
              </Badge>

              <Badge
                variant={karateka.status === "ACTIVE" ? "success" : "danger"}
              >
                {karateka.status === "ACTIVE" ? "Aktif" : "Nonaktif"}
              </Badge>
            </div>

            <div className="flex gap-2 mt-5">
              <Button
                variant="edit"
                onClick={() =>
                  navigate(`/dojo/anggota/edit/${karateka.karatekaId}`)
                }
              >
                Edit
              </Button>

              <Button
                variant={karateka.status === "ACTIVE" ? "danger" : "success"}
                onClick={() => setOpenDialog(true)}
              >
                {karateka.status === "ACTIVE" ? "Nonaktifkan" : "Aktifkan"}
              </Button>
            </div>
          </div>

          <div className="border-t border-gray-100 mt-6 pt-6 space-y-6">
            <InfoItem label="Afiliasi Dojo" value={karateka.dojo.dojoName} />

            <InfoItem
              label="Tanggal Bergabung"
              value={new Date(karateka.joinedAt).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            />
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          {/* Information */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6 text-gray-900">
              <User size={28} className="text-gray-400" />
              <h2 className="text-lg font-bold">Informasi Pribadi</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <InfoItem
                label="Jenis Kelamin"
                value={karateka.gender === "MALE" ? "Laki-laki" : "Perempuan"}
              />
              <InfoItem
                label="Tanggal Lahir"
                value={new Date(karateka.birthDate).toLocaleDateString(
                  "id-ID",
                  {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  },
                )}
              />

              <InfoItem label="Alamat" value={karateka.address} />

              <InfoItem
                label="Umur"
                value={`${calculateAge(karateka.birthDate)} Tahun`}
              />
            </div>
          </div>

          {/* Contact */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6 text-gray-900">
              <Phone size={28} className="text-gray-400" />
              <h2 className="text-lg font-bold">Kontak & Keluarga</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <InfoItem
                label="No. Handphone"
                value={karateka.numberPhone || "-"}
              />
              <InfoItem
                label="Nama Orang Tua / Wali"
                value={karateka.parentName || "-"}
              />
              <div className="sm:col-span-2">
                <InfoItem
                  label="No. HP Orang Tua"
                  value={karateka.parentPhone || "-"}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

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
            Prestasi
          </button>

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
        </div>
      </div>

      {activeTab === "competition" ? (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold">Riwayat Prestasi</h2>

            <Button onClick={() => setOpenCompetitionModal(true)}>
              Tambah Prestasi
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
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold">Riwayat Latihan</h2>

            <div className="flex gap-2">
              <select
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                className="border border-gray-300 rounded-lg px-3 py-2"
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {new Date(2026, i).toLocaleString("id-ID", {
                      month: "long",
                    })}
                  </option>
                ))}
              </select>

              <select
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="border border-gray-300 rounded-lg px-3 py-2"
              >
                {Array.from({ length: 5 }, (_, i) => {
                  const yearValue = new Date().getFullYear() - i;

                  return (
                    <option key={yearValue} value={yearValue}>
                      {yearValue}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="bg-green-50 border border-green-100 rounded-xl p-4">
              <p className="text-sm text-gray-500">Kehadiran</p>

              <p className="text-2xl font-bold text-green-600">
                {attendancePercentage}%
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <p className="text-sm text-gray-500">Hadir</p>

              <p className="text-2xl font-bold text-blue-600">{hadir}</p>
            </div>

            <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-4">
              <p className="text-sm text-gray-500">Sakit</p>

              <p className="text-2xl font-bold text-yellow-600">{sakit}</p>
            </div>

            <div className="bg-cyan-50 border border-cyan-100 rounded-xl p-4">
              <p className="text-sm text-gray-500">Izin</p>

              <p className="text-2xl font-bold text-cyan-600">{izin}</p>
            </div>

            <div className="bg-red-50 border border-red-100 rounded-xl p-4">
              <p className="text-sm text-gray-500">Alpha</p>

              <p className="text-2xl font-bold text-red-600">{alpha}</p>
            </div>
          </div>

          <AttendanceTable attendances={attendances} />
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
        title="Hapus Prestasi"
        description={`Apakah yakin ingin menghapus prestasi "${selectedDeleteCompetition?.competitionName}"?`}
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
