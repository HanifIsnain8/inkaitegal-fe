import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { createTraining, updateTraining } from "@/services/trainingService";
import {
  createAttendances,
  updateParticipants,
} from "@/services/attendanceService";
import type { Karateka } from "@/types/karateka";
import { toast } from "sonner";

interface Props {
  type: "create" | "edit";
  trainingId?: string;
  instructors: Karateka[];
  students: Karateka[];
  selectedParticipants?: string[];
  initialData?: {
    title: string;
    trainingStart: string;
    trainingEnd: string;
    instructorId: string;
  };
}

export default function TrainingForm({
  type,
  trainingId,
  instructors,
  selectedParticipants,
  students,
  initialData,
}: Props) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState(initialData?.title || "");
  const [trainingDate, setTrainingDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [instructorId, setInstructorId] = useState(
    initialData?.instructorId || "",
  );

  const [selectedKaratekas, setSelectedKaratekas] = useState(
    selectedParticipants ?? [],
  );

  const handleToggleKarateka = (karatekaId: string) => {
    setSelectedKaratekas((prev) =>
      prev.includes(karatekaId)
        ? prev.filter((id) => id !== karatekaId)
        : [...prev, karatekaId],
    );
  };

  const handleSelectAll = () => {
    setSelectedKaratekas(students.map((item) => item.karatekaId));
  };

  const handleClearAll = () => {
    setSelectedKaratekas([]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const start = new Date(`${trainingDate}T${startTime}`);
      const end = new Date(`${trainingDate}T${endTime}`);

      if (start >= end) {
        toast.error("Tanggal akhir harus lebih besar dari tanggal awal");
        return;
      }

      if (selectedKaratekas.length === 0) {
        toast.error("Pilih minimal satu anggota");
        return;
      }

      const payload = {
        title,
        trainingStart: start.toISOString(),
        trainingEnd: end.toISOString(),
        instructorId,
      };

      if (type === "create") {
        const response = await createTraining(payload);

        const trainingId = response.data.trainingId;

        if (selectedKaratekas.length > 0) {
          await createAttendances(trainingId, selectedKaratekas);
        }
      } else {
        await updateTraining(trainingId!, payload);

        await updateParticipants(trainingId!, selectedKaratekas);
      }

      navigate("/dojo/jadwal");
    } catch (error) {
      toast.error("Gagal membuat latihan");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!initialData) return;

    const start = new Date(initialData.trainingStart);

    const end = new Date(initialData.trainingEnd);

    setTrainingDate(start.toISOString().split("T")[0]);

    setStartTime(start.toTimeString().slice(0, 5));

    setEndTime(end.toTimeString().slice(0, 5));
  }, [initialData]);

  useEffect(() => {
    if (selectedParticipants) {
      setSelectedKaratekas(selectedParticipants);
    }
  }, [selectedParticipants]);

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-gray-100 p-8"
    >
      <div className="grid md:grid-cols-2 gap-6">
        <Input
          label="Judul Latihan"
          placeholder="Contoh: Latihan rutin"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Pelatih
          </label>

          <select
            value={instructorId}
            onChange={(e) => setInstructorId(e.target.value)}
            className="w-full h-10 border border-gray-300 rounded-lg px-3"
            required
          >
            <option value="">Pilih Pelatih</option>

            {instructors.map((instructor) => (
              <option key={instructor.karatekaId} value={instructor.karatekaId}>
                {instructor.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-6">
        <Input
          type="date"
          label="Tanggal Latihan"
          value={trainingDate}
          onChange={(e) => setTrainingDate(e.target.value)}
          required
        />

        <Input
          type="time"
          label="Waktu Mulai"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          required
        />

        <Input
          type="time"
          label="Waktu Selesai"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          required
        />
      </div>

      <div className="border-t border-gray-100 pt-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-gray-900">Peserta Latihan</h3>

            <p className="text-sm text-gray-500">
              {selectedKaratekas.length} peserta dipilih
            </p>
          </div>

          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={handleSelectAll}>
              Pilih Semua
            </Button>

            <Button type="button" variant="outline" onClick={handleClearAll}>
              Bersihkan
            </Button>
          </div>
        </div>

        <div className="max-h-80 overflow-y-auto border border-gray-200 rounded-xl p-4">
          <div className="grid md:grid-cols-2 gap-3">
            {students.map((student) => (
              <label
                key={student.karatekaId}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedKaratekas.includes(student.karatekaId)}
                  onChange={() => handleToggleKarateka(student.karatekaId)}
                />

                <span className="text-sm">{student.name}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-8">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate("/dojo/jadwal")}
        >
          Batal
        </Button>

        <Button type="submit" isLoading={loading}>
          {type === "create" ? "Tambah Jadwal" : "Simpan"}
        </Button>
      </div>
    </form>
  );
}
