import { useEffect, useState } from "react";
import { toast } from "sonner";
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
  karatekaId: string;
  competition?: Competition | null;
  onSuccess?: () => void;
}

export default function CompetitionForm({
  karatekaId,
  competition,
  onSuccess,
}: Props) {
  const [loading, setLoading] = useState(false);

  const [competitionName, setCompetitionName] = useState("");
  const [level, setLevel] = useState<CompetitionLevel>("DISTRICT");
  const [category, setCategory] = useState<CompetitionCategory>("KATA");
  const [achievement, setAchievement] =
    useState<CompetitionAchievement>("NONE");
  const [competitionDate, setCompetitionDate] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);

  const isEdit = !!competition;

  useEffect(() => {
    if (competition) {
      setCompetitionName(competition.competitionName);
      setLevel(competition.level);
      setCategory(competition.category);
      setAchievement(competition.achievement);
      setCompetitionDate(
        competition.competitionDate
          ? competition.competitionDate.split("T")[0]
          : "",
      );
      setProofFile(null);
    } else {
      resetForm();
    }
  }, [competition]);

  const resetForm = () => {
    setCompetitionName("");
    setLevel("DISTRICT");
    setCategory("KATA");
    setAchievement("NONE");
    setCompetitionDate("");
    setProofFile(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (isEdit && competition) {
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

        const originalDate = competition.competitionDate
          ? competition.competitionDate.split("T")[0]
          : "";

        if (competitionDate !== originalDate) {
          payload.competitionDate = new Date(competitionDate).toISOString();
        }

        if (Object.keys(payload).length === 0 && !proofFile) {
          toast.info("Tidak ada perubahan data");
          return;
        }

        await updateCompetition(competition.competitionId, {
          ...payload,
          proof: proofFile ?? undefined,
        });

        toast.success("Data kompetisi berhasil diperbarui");
      } else {
        if (!proofFile) {
          toast.error("Bukti kompetisi wajib dilampirkan");
          return;
        }

        await createCompetition({
          competitionName,
          level,
          category,
          achievement,
          competitionDate: new Date(competitionDate).toISOString(),
          karatekaId,
          proof: proofFile!,
        });

        toast.success("Pengajuan kompetisi berhasil dikirim");
      }

      if (onSuccess) onSuccess();
      if (!isEdit) resetForm();
    } catch (error: any) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Gagal menyimpan data kompetisi",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-gray-100 shadow-sm">
      <div className="px-6 py-5 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-900">
          {isEdit ? "Edit Kompetisi" : "Tambah Kompetisi"}
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          {isEdit
            ? "Perbarui data kompetisi karateka."
            : "Ajukan riwayat kompetisi karateka beserta bukti."}
        </p>
      </div>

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

          <Input
            type="date"
            label="Tanggal Kompetisi"
            value={competitionDate}
            onChange={(e) => setCompetitionDate(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Bukti Kompetisi {!isEdit && <span className="text-red-500">*</span>}
          </label>
          <input
            type="file"
            accept="image/jpeg,image/png,application/pdf"
            onChange={(e) => setProofFile(e.target.files?.[0] ?? null)}
            className="w-full border border-gray-300 rounded-lg p-2 text-sm"
            required={!isEdit}
          />
        </div>

        <div className="flex justify-end pt-4 border-t border-gray-100">
          <Button type="submit" isLoading={loading}>
            {isEdit ? "Simpan Perubahan" : "Ajukan Kompetisi"}
          </Button>
        </div>
      </form>
    </div>
  );
}
