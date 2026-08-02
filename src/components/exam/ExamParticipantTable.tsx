import Table from "@/components/ui/Table";
import { CheckCircle2, XCircle, Clock } from "lucide-react";
import BeltBadge from "../ui/BeltBadge";
import { Button } from "../ui/Button";
import { toast } from "sonner";

interface Participant {
  participantId: string;
  currentBelt: string;
  targetBelt: string | null;
  status: "REGISTERED" | "PASSED" | "FAILED";
  kihonScore?: number | null;
  kataScore?: number | null;
  kumiteScore?: number | null;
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
  participants: Participant[];
  loading: boolean;
  currentPage?: number;
  limit?: number;
  examStatus?: "DRAFT" | "OPEN" | "CLOSED" | "FINISHED";
  onAssess: (participant: Participant) => void;
}

export default function ExamParticipantTable({
  participants,
  loading,
  currentPage = 1,
  limit = 10,
  examStatus = "OPEN",
  onAssess,
}: Props) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-gray-500">
        Memuat daftar peserta ujian...
      </div>
    );
  }

  // Handler klik tombol Beri Nilai / Edit Nilai
  const handleAssessClick = (participant: Participant) => {
    // Bolehkan penilaian jika status CLOSED atau FINISHED
    if (examStatus !== "CLOSED" && examStatus !== "FINISHED") {
      toast.warning(
        "Penilaian belum dapat dilakukan karena status pendaftaran peserta belum ditutup.",
      );
      return;
    }

    onAssess(participant);
  };

  const columns = [
    {
      header: "No",
      render: (_: Participant, index: number) => {
        const rowNumber = (currentPage - 1) * limit + index + 1;
        return (
          <span className="text-sm font-medium text-gray-700">{rowNumber}</span>
        );
      },
    },
    {
      header: "Nama Lengkap",
      align: "left" as const,
      render: (p: Participant) => (
        <span className="font-semibold text-gray-900">{p.karateka.name}</span>
      ),
    },
    {
      header: "Asal Dojo",
      render: (p: Participant) => p.dojo.dojoName,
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
          <span className="text-gray-400">-</span>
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
      header: "Status",
      render: (p: Participant) => (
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
  ];

  if (examStatus !== "FINISHED") {
    columns.push({
      header: "Aksi",
      render: (p: Participant) => (
        <>
          {p.status === "REGISTERED" ? (
            <Button size="sm" onClick={() => handleAssessClick(p)}>
              Beri Nilai
            </Button>
          ) : (
            <Button
              size="sm"
              variant="edit"
              onClick={() => handleAssessClick(p)}
              className="text-xs"
            >
              Edit Nilai
            </Button>
          )}
        </>
      ),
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
