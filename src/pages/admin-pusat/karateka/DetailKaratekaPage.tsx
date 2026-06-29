import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, User, Phone } from "lucide-react";
import BeltBadge from "@/components/ui/BeltBadge";
import Badge from "@/components/ui/Badge";
import {
  getAttendancesByKaratekaId,
  getKaratekaById,
  getTrainingLedByKaratekaId,
} from "@/services/karatekaService";
import { getAllCompetition } from "@/services/competitionService";
import type { Karateka } from "@/types/karateka";
import type { Competition } from "@/types/competition";
import type { KaratekaAttendance } from "@/types/attendance";
import AttendanceTab from "@/components/karateka/AttendanceTab";
import InfoItem from "@/components/ui/InfoItem";
import { calculateAge } from "@/utils/date";
import type { PaginationData } from "@/types/pagination";
import CompetitionTable from "@/components/competition/CompetitionTable";
import Pagination from "@/components/ui/Pagination";
import type { TrainingLed } from "@/types/training";
import TrainingLedTable from "@/components/training/TrainingLedTable";
import MonthYearFilter from "@/components/ui/MonthYearFilter";

export default function DetailKaratekaPage() {
  const { id } = useParams();
  const [karateka, setKarateka] = useState<Karateka | null>(null);
  const [loading, setLoading] = useState(true);
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [attendances, setAttendances] = useState<KaratekaAttendance[]>([]);
  const [trainingsLed, setTrainingsLed] = useState<TrainingLed[]>([]);
  const [activeTab, setActiveTab] = useState<
    "competition" | "attendance" | "teaching"
  >("competition");
  const [pageAttendances, setPageAttendances] = useState(1);
  const [paginationAttendances, setPaginationAttendances] =
    useState<PaginationData | null>(null);
  const [teachingMonth, setTeachingMonth] = useState(new Date().getMonth() + 1);
  const [teachingYear, setTeachingYear] = useState(new Date().getFullYear());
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

  const fetchAttendances = async () => {
    try {
      const response = await getAttendancesByKaratekaId(
        id!,
        pageAttendances,
        10,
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
        String(teachingMonth),
        String(teachingYear),
      );

      setTrainingsLed(response.data);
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
    if (!id) return;

    fetchAttendances();
  }, [id, pageAttendances]);

  useEffect(() => {
    if (karateka?.role === "COACH" && karateka?.karatekaId) {
      fetchTrainingLed();
    }
  }, [teachingMonth, teachingYear]);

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
          to="/pusat/dojo"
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
        to={`/pusat/dojo/${karateka.dojo.dojoId}`}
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

              <Badge variant={karateka.role === "COACH" ? "info" : "success"}>
                {karateka.role === "COACH" ? "Pelatih" : "Anggota"}
              </Badge>

              <Badge
                variant={karateka.status === "ACTIVE" ? "success" : "danger"}
              >
                {karateka.status === "ACTIVE" ? "Aktif" : "Nonaktif"}
              </Badge>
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

          {karateka.role === "COACH" && (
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
          )}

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

      {activeTab === "competition" && (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold">Riwayat Prestasi</h2>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <CompetitionTable
              competitions={competitions}
              currentPage={paginationCompetitions?.page ?? 1}
              limit={paginationCompetitions?.limit ?? 10}
              readOnly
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
      )}

      {activeTab === "attendance" && (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold">10 Latihan Terakhir</h2>

              <p className="text-sm text-gray-500 mt-1">
                Menampilkan riwayat latihan terbaru anggota.
              </p>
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

          <AttendanceTab attendances={attendances} />

          {paginationAttendances && (
            <div className="p-6 border-t border-gray-100">
              <Pagination
                currentPage={paginationAttendances.page}
                totalPages={paginationAttendances.totalPages}
                onPageChange={setPageAttendances}
              />
            </div>
          )}
        </div>
      )}

      {activeTab === "teaching" && (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold">Riwayat Melatih</h2>

            <MonthYearFilter
              month={teachingMonth}
              year={teachingYear}
              onMonthChange={setTeachingMonth}
              onYearChange={setTeachingYear}
            />
          </div>

          <TrainingLedTable trainings={trainingsLed} />
        </div>
      )}
    </div>
  );
}
