import Table from "@/components/ui/Table";
import { CheckCircle2, XCircle, Clock } from "lucide-react";
import BeltBadge from "../ui/BeltBadge";
import { Button } from "../ui/Button";
import type { ExamParticipant } from "@/types/exam";

interface Props {
  participants: ExamParticipant[];
  loading: boolean;
  currentPage?: number;
  limit?: number;
  examStatus?: "DRAFT" | "OPEN" | "CLOSED" | "FINISHED";
  selectedIds: string[];
  onSelectToggle: (participantId: string) => void;
  onSelectAllToggle: (allIds: string[]) => void;
  onAssignSingle: (participant: ExamParticipant) => void;
}

export default function ExamParticipantTable({
  participants,
  loading,
  currentPage = 1,
  limit = 10,
  examStatus = "OPEN",
  selectedIds,
  onSelectToggle,
  onSelectAllToggle,
  onAssignSingle,
}: Props) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-gray-500">
        Memuat daftar peserta ujian...
      </div>
    );
  }

  const isAllSelected =
    participants.length > 0 &&
    participants.every((p) => selectedIds.includes(p.participantId));

  const columns = [
    {
      header: (
        <input
          type="checkbox"
          checked={isAllSelected}
          onChange={(e) =>
            onSelectAllToggle(
              e.target.checked ? participants.map((p) => p.participantId) : [],
            )
          }
          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
      ),
      render: (p: ExamParticipant) => (
        <input
          type="checkbox"
          checked={selectedIds.includes(p.participantId)}
          onChange={() => onSelectToggle(p.participantId)}
          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
      ),
    },
    {
      header: "No",
      render: (_: ExamParticipant, index: number) => {
        const rowNumber = (currentPage - 1) * limit + index + 1;
        return (
          <span className="text-sm font-medium text-gray-700">{rowNumber}</span>
        );
      },
    },
    {
      header: "Nama Lengkap",
      align: "left" as const,
      render: (p: ExamParticipant) => (
        <span className="font-semibold text-gray-900">{p.karateka.name}</span>
      ),
    },
    {
      header: "Asal Dojo",
      render: (p: ExamParticipant) => p.dojo.dojoName,
    },
    {
      header: "Nilai",
      render: (p: ExamParticipant) => {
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
      render: (p: ExamParticipant) => <BeltBadge belt={p.currentBelt} />,
    },
    {
      header: "Sabuk Baru",
      render: (p: ExamParticipant) =>
        p.targetBelt ? (
          <BeltBadge belt={p.targetBelt} />
        ) : (
          <span className="text-gray-400">-</span>
        ),
    },
    {
      header: "Status",
      render: (p: ExamParticipant) => (
        <>
          {p.status === "PASSED" ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-full">
              <CheckCircle2 size={12} /> Lulus
            </span>
          ) : p.status === "FAILED" ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 bg-red-50 px-2.5 py-1 rounded-full">
              <XCircle size={12} /> Gagal
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
              <Clock size={12} /> Terdaftar
            </span>
          )}
        </>
      ),
    },
    {
      header: "Penguji",
      render: (p: ExamParticipant) => {
        // Jika status sudah bukan REGISTERED, tampilkan nama penguji jika ada, atau tanda '-'
        if (p.status !== "REGISTERED") {
          return p.examiner ? (
            <span className="font-semibold text-gray-900">
              {p.examiner.name}
            </span>
          ) : (
            <span className="text-gray-400">-</span>
          );
        }

        // Jika status masih REGISTERED
        return p.examiner ? (
          <span className="font-semibold text-gray-900">{p.examiner.name}</span>
        ) : (
          <span className="text-xs text-amber-600 italic">
            Belum ditentukan
          </span>
        );
      },
    },
    {
      header: "Keterangan",
      render: (p: ExamParticipant) => p.note || "-",
    },
  ];

  if (examStatus !== "FINISHED") {
    columns.push({
      header: "Aksi",
      render: (p: ExamParticipant) => {
        // Sembunyikan tombol "Set/Ubah Penguji" jika peserta sudah dinilai (bukan REGISTERED)
        if (p.status !== "REGISTERED") {
          return (
            <span className="text-xs text-gray-400 italic">
              Selesai Evaluasi
            </span>
          );
        }

        return (
          <Button
            size="sm"
            variant="primary"
            onClick={() => onAssignSingle(p)}
            className="text-xs"
          >
            {p.examiner ? "Ubah Penguji" : "Set Penguji"}
          </Button>
        );
      },
    });
  }

  return (
    <Table
      data={participants}
      columns={columns}
      keyExtractor={(p) => p.participantId}
    />
  );
}
