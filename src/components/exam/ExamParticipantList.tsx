import { useMemo, useState } from "react";
import {
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  Users,
  UserPlus,
  AlertTriangle,
  Lock,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Table from "@/components/ui/Table";
import BeltBadge from "@/components/ui/BeltBadge";
import Pagination from "@/components/ui/Pagination";
import {
  deleteParticipant,
  registerExamParticipants,
} from "@/services/examService";
import type { Karateka } from "@/types/karateka";
import { toast } from "sonner";

interface Participant {
  participantId: string;
  currentBelt: string;
  targetBelt: string | null;
  status: "REGISTERED" | "PASSED" | "FAILED";
  kihonScore?: number | null;
  kataScore?: number | null;
  kumiteScore?: number | null;
  note?: string | null;
  examiner?: {
    examinerId: string;
    name: string;
  } | null;
  karateka: {
    karatekaId: string;
    name: string;
  };
  dojo: {
    dojoId: string;
    dojoName: string;
  };
}

interface Props {
  examId: string;
  examStatus?: "DRAFT" | "OPEN" | "CLOSED" | "FINISHED";
  students: Karateka[];
  participants: Participant[];
  selectedParticipants: string[];
  setSelectedParticipants: React.Dispatch<React.SetStateAction<string[]>>;
  registeredIds: string[];
  setRegisteredIds?: React.Dispatch<React.SetStateAction<string[]>>;
  onRefresh: () => void;
}

const renderExamStatusBadge = (status: "REGISTERED" | "PASSED" | "FAILED") => {
  switch (status) {
    case "PASSED":
      return (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-200">
          <CheckCircle2 size={12} /> Lulus
        </span>
      );
    case "FAILED":
      return (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
          <XCircle size={12} /> Gagal
        </span>
      );
    case "REGISTERED":
    default:
      return (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
          <Clock size={12} /> Terdaftar
        </span>
      );
  }
};

export default function ExamParticipantList({
  examId,
  examStatus = "OPEN",
  students,
  participants,
  selectedParticipants,
  setSelectedParticipants,
  registeredIds,
  onRefresh,
}: Props) {
  const [activeTab, setActiveTab] = useState<"registered" | "add">(
    "registered",
  );
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // --- STATE PAGINASI CLIENT SIDE ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const isOpen = examStatus === "OPEN";

  const [participantToDelete, setParticipantToDelete] =
    useState<Participant | null>(null);

  // 1. Dapatkan daftar siswa yang "Belum Terdaftar"
  const unregistredStudents = useMemo(() => {
    return students.filter(
      (student) => !registeredIds.includes(student.karatekaId),
    );
  }, [students, registeredIds]);

  // 2. Filter data berdasarkan tab aktif dan keyword pencarian
  const filteredData = useMemo(() => {
    const query = search.toLowerCase();
    if (activeTab === "registered") {
      return participants.filter((p) =>
        p.karateka.name.toLowerCase().includes(query),
      );
    } else {
      return unregistredStudents.filter((student) =>
        student.name.toLowerCase().includes(query),
      );
    }
  }, [activeTab, participants, unregistredStudents, search]);

  // 3. Kalkulasi total data & total halaman client-side
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;

  // 4. Slice data sesuai halaman aktif saat ini
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredData, currentPage, itemsPerPage]);

  // Handler pergantian kata kunci pencarian
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  // Handler perpindahan tab
  const handleTabChange = (tab: "registered" | "add") => {
    setActiveTab(tab);
    setSearch("");
    setCurrentPage(1);
  };

  const handleToggle = (karatekaId: string) => {
    if (!isOpen) return;
    setSelectedParticipants((prev) =>
      prev.includes(karatekaId)
        ? prev.filter((id) => id !== karatekaId)
        : [...prev, karatekaId],
    );
  };

  const handleSelectAll = () => {
    if (!isOpen) return;
    setSelectedParticipants(unregistredStudents.map((item) => item.karatekaId));
  };

  const handleClear = () => {
    setSelectedParticipants([]);
  };

  // Toggle select untuk seluruh item di HALAMAN SAAT INI
  const isAllCurrentPageSelected = useMemo(() => {
    if (paginatedData.length === 0 || activeTab !== "add") return false;
    return (paginatedData as Karateka[]).every((student) =>
      selectedParticipants.includes(student.karatekaId),
    );
  }, [paginatedData, selectedParticipants, activeTab]);

  const handleToggleCurrentPage = () => {
    if (!isOpen) return;
    const currentPageIds = (paginatedData as Karateka[]).map(
      (s) => s.karatekaId,
    );

    if (isAllCurrentPageSelected) {
      // Uncheck semua yang ada di halaman ini
      setSelectedParticipants((prev) =>
        prev.filter((id) => !currentPageIds.includes(id)),
      );
    } else {
      // Check semua yang ada di halaman ini
      setSelectedParticipants((prev) =>
        Array.from(new Set([...prev, ...currentPageIds])),
      );
    }
  };

  const handleSubmit = async () => {
    if (!isOpen) {
      toast.error(
        "Pendaftaran peserta hanya dapat dilakukan saat status ujian OPEN.",
      );
      return;
    }

    try {
      setLoading(true);

      const newParticipantsOnly = selectedParticipants.filter(
        (id) => !registeredIds.includes(id),
      );

      if (newParticipantsOnly.length === 0) {
        toast.warning("Tidak ada peserta baru yang dipilih.");
        return;
      }

      await registerExamParticipants(examId, newParticipantsOnly);

      onRefresh();
      setSelectedParticipants([]);
      handleTabChange("registered");
      toast.success("Daftar peserta berhasil diperbarui.");
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data?.message || "Gagal mendaftarkan peserta.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDelete = (participant: Participant) => {
    if (!isOpen) {
      toast.error("Peserta hanya dapat dihapus saat status ujian OPEN.");
      return;
    }
    setParticipantToDelete(participant);
  };

  const handleConfirmDelete = async () => {
    if (!participantToDelete) return;

    if (!isOpen) {
      toast.error("Penghapusan peserta tidak diizinkan.");
      setParticipantToDelete(null);
      return;
    }

    try {
      setLoading(true);

      await deleteParticipant(participantToDelete.participantId);

      const karatekaId = participantToDelete.karateka.karatekaId;
      setSelectedParticipants((prev) => prev.filter((id) => id !== karatekaId));

      onRefresh();
      toast.success("Peserta berhasil dihapus dari ujian.");
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data?.message || "Gagal menghapus peserta.");
    } finally {
      setLoading(false);
      setParticipantToDelete(null);
    }
  };

  // 1. Kolom untuk Tab Peserta Terdaftar
  const registeredColumns = [
    {
      header: "No",
      render: (_: Participant, index: number) => (
        <span className="text-sm font-medium text-gray-700">
          {(currentPage - 1) * itemsPerPage + index + 1}
        </span>
      ),
    },
    {
      header: "Nama Lengkap",
      align: "left" as const,
      render: (p: Participant) => (
        <span className="font-semibold text-gray-900">{p.karateka.name}</span>
      ),
    },
    {
      header: "Nilai",
      render: (p: Participant) => {
        const hasScores =
          p.kihonScore !== null &&
          p.kataScore !== null &&
          p.kumiteScore !== null &&
          p.kihonScore !== undefined &&
          p.kataScore !== undefined &&
          p.kumiteScore !== undefined;

        if (!hasScores) {
          return (
            <span className="text-xs text-gray-400 italic">Belum dinilai</span>
          );
        }

        return (
          <div className="flex flex-col gap-1 text-xs">
            <div className="flex items-center gap-2 text-gray-600 font-mono">
              <span>
                Kihon: <strong className="text-gray-800">{p.kihonScore}</strong>
              </span>
              <span>
                Kata: <strong className="text-gray-800">{p.kataScore}</strong>
              </span>
              <span>
                Kumite:{" "}
                <strong className="text-gray-800">{p.kumiteScore}</strong>
              </span>
            </div>
          </div>
        );
      },
    },
    {
      header: "Sabuk Asal",
      render: (p: Participant) => <BeltBadge belt={p.currentBelt} />,
    },
    {
      header: "Sabuk Baru",
      render: (p: Participant) =>
        p.targetBelt ? (
          <BeltBadge belt={p.targetBelt} />
        ) : (
          <span className="text-gray-400 font-medium">-</span>
        ),
    },
    {
      header: "Status",
      render: (p: Participant) => renderExamStatusBadge(p.status),
    },
    {
      header: "Penguji",
      render: (p: Participant) => {
        if (p.examiner) {
          return (
            <span className="font-semibold text-gray-900">
              {p.examiner.name}
            </span>
          );
        }

        if (p.status !== "REGISTERED") {
          return <span className="text-gray-400">-</span>;
        }

        return (
          <span className="text-xs text-amber-600 italic">
            Belum ditentukan
          </span>
        );
      },
    },
    {
      header: "Keterangan",
      render: (p: Participant) => p.note || "-",
    },
  ];

  if (examStatus === "OPEN") {
    registeredColumns.push({
      header: "Aksi",
      render: (p: Participant) => (
        <Button
          size="sm"
          variant="danger"
          onClick={() => handleOpenDelete(p)}
          disabled={
            !isOpen || loading || p.status === "PASSED" || p.status === "FAILED"
          }
          title={
            !isOpen
              ? "Perubahan peserta hanya dapat dilakukan saat status OPEN"
              : p.status !== "REGISTERED"
                ? "Tidak dapat membatalkan peserta yang sudah dinilai"
                : "Batalkan Pendaftaran"
          }
        >
          Hapus
        </Button>
      ),
    });
  }

  // 2. Kolom untuk Tab Tambah Murid Baru
  const addColumns = [
    {
      header: (
        <div className="flex items-center justify-center">
          <input
            type="checkbox"
            checked={isAllCurrentPageSelected}
            onChange={handleToggleCurrentPage}
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
            title="Pilih semua di halaman ini"
          />
        </div>
      ),
      render: (student: Karateka) => (
        <div className="flex items-center justify-center">
          <input
            type="checkbox"
            checked={selectedParticipants.includes(student.karatekaId)}
            onChange={() => handleToggle(student.karatekaId)}
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
          />
        </div>
      ),
    },
    {
      header: "Nama Lengkap",
      align: "left" as const,
      render: (student: Karateka) => (
        <span className="font-semibold text-gray-900">{student.name}</span>
      ),
    },
    {
      header: "Sabuk Saat Ini",
      render: (student: Karateka) => <BeltBadge belt={student.belt} />,
    },
  ];

  const newlySelectedCount = selectedParticipants.filter(
    (id) => !registeredIds.includes(id),
  ).length;

  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-8">
      {/* Banner Peringatan jika status Bukan OPEN */}
      {!isOpen && (
        <div className="mb-6 flex items-center gap-3 p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-800 text-sm font-medium">
          <Lock size={18} className="shrink-0 text-amber-600" />
          <span>
            Penambahan atau penghapusan peserta hanya dapat dilakukan ketika
            status ujian <strong> OPEN </strong>.
          </span>
        </div>
      )}

      {/* Tab Selector */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => handleTabChange("registered")}
          className={`flex items-center gap-2 py-3 px-4 border-b-2 font-semibold text-sm transition-colors ${
            activeTab === "registered"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
          }`}
        >
          <Users size={16} />
          Peserta Terdaftar ({participants.length})
        </button>

        <button
          onClick={() => {
            if (!isOpen) {
              toast.info(
                "Status ujian harus OPEN untuk mendaftarkan peserta baru.",
              );
              return;
            }
            handleTabChange("add");
          }}
          disabled={!isOpen}
          className={`flex items-center gap-2 py-3 px-4 border-b-2 font-semibold text-sm transition-colors ${
            !isOpen
              ? "opacity-50 cursor-not-allowed border-transparent text-gray-400"
              : activeTab === "add"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
          }`}
        >
          <UserPlus size={16} />
          Daftarkan Peserta ({unregistredStudents.length})
        </button>
      </div>

      {/* Kontrol Atas (Pencarian & Bulk Action) */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
        <div className="relative w-full md:max-w-xs">
          <Search size={18} className="absolute left-3 top-3 text-gray-400" />
          <Input
            placeholder="Cari karateka..."
            value={search}
            onChange={handleSearchChange}
            className="pl-10"
          />
        </div>

        {activeTab === "add" && isOpen && (
          <div className="flex gap-2 w-full md:w-auto">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <UserCheck size={18} className="text-blue-600 shrink-0" />
              <span>
                Terpilih: <strong>{newlySelectedCount}</strong> karateka
              </span>
            </div>

            <Button
              isLoading={loading}
              onClick={handleSubmit}
              size="sm"
              disabled={!isOpen || newlySelectedCount === 0}
            >
              Simpan Pendaftaran ({newlySelectedCount})
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={handleSelectAll}
              className="flex-1 md:flex-none text-xs"
            >
              Pilih Semua ({unregistredStudents.length})
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleClear}
              className="flex-1 md:flex-none text-xs"
            >
              Bersihkan Pilihan
            </Button>
          </div>
        )}
      </div>

      {/* TAMPILAN TAB 1: TABEL PESERTA TERDAFTAR */}
      {activeTab === "registered" && (
        <div>
          {filteredData.length === 0 ? (
            <div className="p-10 text-center text-gray-500">
              Belum ada peserta yang didaftarkan pada ujian ini.
            </div>
          ) : (
            <Table
              data={paginatedData as Participant[]}
              columns={registeredColumns}
              keyExtractor={(p) => p.participantId}
            />
          )}
        </div>
      )}

      {/* TAMPILAN TAB 2: TABEL ANGGOTA BELUM TERDAFTAR */}
      {activeTab === "add" && isOpen && (
        <div>
          {filteredData.length === 0 ? (
            <div className="p-10 text-center text-gray-500">
              Semua karateka aktif di dojo Anda sudah didaftarkan.
            </div>
          ) : (
            <Table
              data={paginatedData as Karateka[]}
              columns={addColumns}
              keyExtractor={(s) => s.karatekaId}
            />
          )}
        </div>
      )}

      {/* COMPONENT PAGINASI */}
      {totalItems > 0 && (
        <div className="mt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
          />
        </div>
      )}

      {/* MODAL KONFIRMASI HAPUS */}
      {participantToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-3 text-red-600">
              <div className="p-2 bg-red-50 rounded-full">
                <AlertTriangle size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">
                Batalkan Pendaftaran
              </h3>
            </div>

            <p className="text-sm text-gray-600">
              Apakah Anda yakin ingin menghapus{" "}
              <strong className="text-gray-900">
                {participantToDelete.karateka.name}
              </strong>{" "}
              dari daftar peserta ujian ini?
            </p>

            <div className="flex justify-end gap-3 pt-2">
              <Button
                variant="outline"
                onClick={() => setParticipantToDelete(null)}
                disabled={loading}
              >
                Batal
              </Button>
              <Button
                variant="danger"
                onClick={handleConfirmDelete}
                isLoading={loading}
              >
                Ya, Hapus
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
