import { useEffect, useState } from "react";
import { toast } from "sonner"; // Pastikan menggunakan library toast Anda (sonner / react-hot-toast)
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import {
  createCompetition,
  updateCompetition,
} from "@/services/competitionService";
import type {
  Competition,
  CompetitionLevel,
  CompetitionCategory,
  CompetitionAchievement,
  UpdateCompetitionRequest,
} from "@/types/competition";

interface Props {
  open: boolean;
  karatekaId: string;
  competition?: Competition | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function CompetitionModal({
  open,
  karatekaId,
  competition,
  onClose,
  onSuccess,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [competitionName, setCompetitionName] = useState("");
  const [level, setLevel] = useState<CompetitionLevel>("DISTRICT");
  const [category, setCategory] = useState<CompetitionCategory>("KATA");
  const [achievement, setAchievement] =
    useState<CompetitionAchievement>("NONE");
  const [competitionDate, setCompetitionDate] = useState("");
  const isEdit = !!competition;

  useEffect(() => {
    if (!open) return;

    if (competition) {
      setCompetitionName(competition.competitionName || "");
      setLevel(competition.level);
      setCategory(competition.category);
      setAchievement(competition.achievement);
      setCompetitionDate(
        competition.competitionDate
          ? competition.competitionDate.split("T")[0]
          : "",
      );
    } else {
      setCompetitionName("");
      setLevel("DISTRICT");
      setCategory("KATA");
      setAchievement("NONE");
      setCompetitionDate("");
    }
  }, [competition, open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (isEdit && competition) {
        // Formats tanggal saat ini menjadi "YYYY-MM-DD" untuk pembandingan presisi
        const originalFormattedDate = competition.competitionDate
          ? competition.competitionDate.split("T")[0]
          : "";

        // Filter hanya field yang benar-benar mengalami perubahan
        const payload: UpdateCompetitionRequest = {};

        if (competitionName !== competition.competitionName) {
          payload.competitionName = competitionName;
        }
        if (level !== competition.level) {
          payload.level = level;
        }
        if (category !== competition.category) {
          payload.category = category;
        }
        if (achievement !== competition.achievement) {
          payload.achievement = achievement;
        }
        if (competitionDate !== originalFormattedDate) {
          payload.competitionDate = new Date(competitionDate).toISOString();
        }

        // Cek jika tidak ada field yang diubah
        if (Object.keys(payload).length === 0) {
          toast.info("Tidak ada perubahan data");
          onClose();
          return;
        }

        await updateCompetition(competition.competitionId, payload);
        toast.success("Data prestasi berhasil diperbarui");
      } else {
        // Mode Tambah Baru (Kirim seluruh data)
        await createCompetition({
          competitionName,
          level,
          category,
          achievement,
          competitionDate: new Date(competitionDate).toISOString(),
          karatekaId,
        });
        toast.success("Data prestasi berhasil ditambahkan");
      }

      onSuccess();
      onClose();
    } catch (error: any) {
      console.error("Gagal menyimpan prestasi:", error);
      toast.error(
        error.response?.data?.message || "Gagal menyimpan data prestasi",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setCompetitionName("");
    setLevel("DISTRICT");
    setCategory("KATA");
    setAchievement("NONE");
    setCompetitionDate("");

    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">
            {isEdit ? "Edit Prestasi" : "Tambah Prestasi"}
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            {isEdit
              ? "Perbarui data prestasi karateka."
              : "Tambahkan riwayat kompetisi karateka."}
          </p>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <Input
            label="Nama Kompetisi"
            placeholder="Masukkan nama kompetisi"
            value={competitionName}
            onChange={(e) => setCompetitionName(e.target.value)}
            maxLength={50}
            required
          />

          <div className="grid md:grid-cols-2 gap-4">
            {/* Level */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Level
              </label>

              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as CompetitionLevel)}
                className="w-full h-10 border border-gray-300 rounded-lg px-3"
              >
                <option value="DISTRICT">Kecamatan</option>
                <option value="CITY">Kota</option>
                <option value="PROVINCE">Provinsi</option>
                <option value="NATIONAL">Nasional</option>
                <option value="INTERNATIONAL">Internasional</option>
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Kategori
              </label>

              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as CompetitionCategory)
                }
                className="w-full h-10 border border-gray-300 rounded-lg px-3"
              >
                <option value="KATA">Kata</option>
                <option value="KUMITE">Kumite</option>
              </select>
            </div>

            {/* Achievement */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prestasi
              </label>

              <select
                value={achievement}
                onChange={(e) =>
                  setAchievement(e.target.value as CompetitionAchievement)
                }
                className="w-full h-10 border border-gray-300 rounded-lg px-3"
              >
                <option value="NONE">Tidak Juara</option>
                <option value="WINNER">Juara 1</option>
                <option value="RUNNER_UP">Juara 2</option>
                <option value="THIRD_PLACE">Juara 3</option>
              </select>
            </div>

            {/* Date */}
            <Input
              type="date"
              label="Tanggal Kompetisi"
              value={competitionDate}
              onChange={(e) => setCompetitionDate(e.target.value)}
              required
            />
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Button type="button" variant="outline" onClick={handleClose}>
              Batal
            </Button>

            <Button type="submit" isLoading={loading}>
              {isEdit ? "Simpan Perubahan" : "Simpan"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
