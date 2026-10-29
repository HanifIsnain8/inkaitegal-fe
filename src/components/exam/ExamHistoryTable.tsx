import Table from "@/components/ui/Table";
import type { ExamHistory } from "@/types/exam";
import BeltBadge from "../ui/BeltBadge";

interface Props {
  examHistory: ExamHistory[];
  loading?: boolean;
  currentPage?: number;
  limit?: number;
}

export default function ExamHistoryTable({
  examHistory,
  loading,
  currentPage = 1,
  limit = 10,
}: Props) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
        Memuat riwayat ujian...
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      render: (_: ExamHistory, index: number) =>
        (currentPage - 1) * limit + index + 1,
    },
    {
      header: "Nama Ujian",
      align: "left" as const,
      render: (item: ExamHistory) => item.exam.title,
    },
    {
      header: "Tanggal Ujian",
      render: (item: ExamHistory) =>
        item.exam.examDate
          ? new Date(item.exam.examDate).toLocaleDateString("id-ID", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })
          : "-",
    },

    {
      header: "Nilai",
      render: (p: ExamHistory) => {
        const hasScores =
          p.kihonScore !== null &&
          p.kataScore !== null &&
          p.kumiteScore !== null;

        if (!hasScores) {
          return (
            <span className="text-xs text-gray-400 italic">Belum dinilai</span>
          );
        }

        return (
          <div className="flex flex-col gap-1 text-xs">
            {/* Rincian Komponen Nilai */}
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
      render: (item: ExamHistory) => <BeltBadge belt={item.currentBelt} />,
    },
    {
      header: "Sabuk Baru",
      render: (item: ExamHistory) =>
        item.targetBelt ? (
          <BeltBadge belt={item.targetBelt} />
        ) : (
          <span className="text-gray-400">-</span>
        ),
    },
    {
      header: "Status",
      render: (item: ExamHistory) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
            item.status.toLowerCase() === "passed" ||
            item.status.toLowerCase() === "lulus"
              ? "bg-green-100 text-green-700"
              : item.status.toLowerCase() === "failed" ||
                  item.status.toLowerCase() === "gagal"
                ? "bg-red-100 text-red-700"
                : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {item.status}
        </span>
      ),
    },
    {
      header: "Penguji",
      render: (p: ExamHistory) =>
        p.examiner ? (
          <span className="font-semibold text-gray-900">{p.examiner.name}</span>
        ) : (
          <span className="text-xs text-amber-600 italic">
            Belum ditentukan
          </span>
        ),
    },
    {
      header: "Keterangan",
      render: (p: ExamHistory) => p.note || "-",
    },
  ];

  return (
    <div>
      <Table
        data={examHistory}
        columns={columns}
        keyExtractor={(item) => item.participantId}
      />
    </div>
  );
}
