import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, User, Phone, Shield } from "lucide-react";
import BeltBadge from "@/components/ui/BeltBadge";
import Badge from "@/components/ui/Badge";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { Button } from "@/components/ui/Button";
import CompetitionModal from "@/components/competition/CompetitionModal";
import CompetitionTable from "@/components/competition/CompetitionTable";
import {
  getKaratekaById,
  updateKaratekaStatus,
} from "@/services/karatekaService";
import {
  getCompetitionByKaratekaId,
  deleteCompetition,
} from "@/services/competitionService";
import type { Karateka } from "@/types/karateka";
import type { Competition } from "@/types/competition";

export default function DetailKaratekaPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [karateka, setKarateka] = useState<Karateka | null>(null);
  const [loading, setLoading] = useState(true);
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [openCompetitionModal, setOpenCompetitionModal] = useState(false);
  const [selectedCompetition, setSelectedCompetition] =
    useState<Competition | null>(null);
  const [selectedDeleteCompetition, setSelectedDeleteCompetition] =
    useState<Competition | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [openDeleteCompetitionDialog, setOpenDeleteCompetitionDialog] =
    useState(false);

  const fetchKaratekaCompetitions = async () => {
    try {
      const competitionResponse = await getCompetitionByKaratekaId(id!);

      setCompetitions(competitionResponse.data);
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

  useEffect(() => {
    const fetchKarateka = async () => {
      try {
        const response = await getKaratekaById(id!);
        setKarateka(response);

        await fetchKaratekaCompetitions();
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchKarateka();
  }, [id]);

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

      {/* Header */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {/*  */}
            <div className="flex-shrink-0 w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold">
              {karateka.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .substring(0, 2)}
            </div>

            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                {karateka.name}
              </h1>
            </div>
          </div>

          {/* Button Action */}
          <div className="py-6 flex items-center gap-3 md:self-start">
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
      </div>

      <div className="grid md:grid-cols-3 gap-6">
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
                label="Tanggal Lahir / Umur"
                value={`${new Date(karateka.birthDate).toLocaleDateString(
                  "id-ID",
                  {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  },
                )} (${calculateAge(karateka.birthDate)} Tahun)`}
              />
              <div className="sm:col-span-2">
                <InfoItem label="Alamat" value={karateka.address} />
              </div>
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

        {/* Dojo */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm h-full">
            <div className="flex items-center gap-3 mb-6 text-gray-900">
              <Shield size={28} className="text-gray-400" />
              <h2 className="text-lg font-bold">Dojo & Registrasi</h2>
            </div>
            <div className="space-y-6">
              <InfoItem label="Afiliasi Dojo" value={karateka.dojo.dojoName} />
              <InfoItem
                label="Tanggal Bergabung"
                value={new Date(karateka.joinedAt).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              />

              <InfoItem
                label="Sabuk"
                value={<BeltBadge belt={karateka.belt} />}
              />

              <InfoItem
                label="Role"
                value={
                  <Badge
                    variant={
                      karateka.role === "INSTRUCTOR" ? "info" : "success"
                    }
                  >
                    {karateka.role === "INSTRUCTOR" ? "Pelatih" : "Murid"}
                  </Badge>
                }
              />

              <InfoItem
                label="Status"
                value={
                  <Badge
                    variant={
                      karateka.status === "ACTIVE" ? "success" : "danger"
                    }
                  >
                    {karateka.status === "ACTIVE" ? "Aktif" : "Nonaktif"}
                  </Badge>
                }
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold">Riwayat Prestasi</h2>

          <Button onClick={() => setOpenCompetitionModal(true)}>
            Tambah Prestasi
          </Button>
        </div>

        <CompetitionTable
          competitions={competitions}
          onEdit={handleEditCompetition}
          onDelete={handleDeleteCompetition}
        />
      </div>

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

function InfoItem({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
        {label}
      </span>

      <div className="font-semibold text-gray-800 break-words">{value}</div>
    </div>
  );
}

function calculateAge(birthDateString: string) {
  const birthDate = new Date(birthDateString);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
}
