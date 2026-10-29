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
import type { Dojo } from "@/types/dojo";
import AddExternalParticipantModal from "./AddExternalParticipantModal";
import BeltBadge from "../ui/BeltBadge";

interface Props {
  type: "create" | "edit";
  trainingId?: string;
  instructors: Karateka[];
  students: Karateka[];
  initialExternalStudents?: Karateka[];
  initialExternalInstructors?: Karateka[];
  selectedParticipants?: string[];
  initialData?: {
    title: string;
    trainingStart: string;
    trainingEnd: string;
    coachIds: string[];
  };
  dojos: Dojo[];
}

export default function TrainingForm({
  type,
  trainingId,
  instructors,
  selectedParticipants,
  students,
  initialExternalStudents,
  initialExternalInstructors,
  initialData,
  dojos,
}: Props) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState(initialData?.title || "");

  // Inisialisasi tanggal minimal dan tanggal hari ini
  const minDateObj = new Date();
  minDateObj.setDate(minDateObj.getDate() - 3);
  const minDateStr = minDateObj.toISOString().split("T")[0];
  const todayStr = new Date().toISOString().split("T")[0];
  const maxDateObj = new Date();
  maxDateObj.setDate(maxDateObj.getDate() + 30); 
  const maxDateStr = maxDateObj.toISOString().split("T")[0];

  // Set default trainingDate ke tanggal hari ini (todayStr)
  const [trainingDate, setTrainingDate] = useState(todayStr);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [coachIds, setCoachIds] = useState<string[]>(
    initialData?.coachIds || [],
  );

  // State Pelatih & Peserta Eksternal
  const [externalStudents, setExternalStudents] = useState<Karateka[]>([]);
  const [externalInstructors, setExternalInstructors] = useState<Karateka[]>(
    [],
  );

  const [selectedKaratekas, setSelectedKaratekas] = useState<string[]>(
    selectedParticipants ?? [],
  );

  // Modal states
  const [openExternalModal, setOpenExternalModal] = useState(false);
  const [openExternalCoachModal, setOpenExternalCoachModal] = useState(false);

  const filteredExternalStudents = externalStudents.filter(
    (external) =>
      !students.some((student) => student.karatekaId === external.karatekaId),
  );

  const filteredExternalInstructors = externalInstructors.filter(
    (external) =>
      !instructors.some((coach) => coach.karatekaId === external.karatekaId),
  );

  const handleToggleKarateka = (karatekaId: string) => {
    setSelectedKaratekas((prev) =>
      prev.includes(karatekaId)
        ? prev.filter((id) => id !== karatekaId)
        : [...prev, karatekaId],
    );
  };

  const handleToggleCoach = (coachId: string) => {
    setCoachIds((prev) =>
      prev.includes(coachId)
        ? prev.filter((id) => id !== coachId)
        : [...prev, coachId],
    );
  };

  const handleSelectAll = () => {
    const allIds = [
      ...students.map((s) => s.karatekaId),
      ...filteredExternalStudents.map((e) => e.karatekaId),
    ];
    setSelectedKaratekas(allIds);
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
        toast.error("Waktu selesai harus lebih besar dari waktu mulai");
        return;
      }

      if (coachIds.length === 0) {
        toast.error("Pilih minimal satu pelatih");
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
        coachIds,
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
        toast.success("Data latihan berhasil diperbaharui");
      }

      navigate("/dojo/latihan");
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialExternalStudents && initialExternalStudents.length > 0) {
      setExternalStudents(initialExternalStudents);
    }
  }, [initialExternalStudents]);

  useEffect(() => {
    if (initialExternalInstructors && initialExternalInstructors.length > 0) {
      setExternalInstructors(initialExternalInstructors);
    }
  }, [initialExternalInstructors]);

  useEffect(() => {
    if (selectedParticipants && selectedParticipants.length > 0) {
      setSelectedKaratekas(selectedParticipants);
    }
  }, [selectedParticipants]);

  useEffect(() => {
    if (!initialData) return;

    const start = new Date(initialData.trainingStart);
    const end = new Date(initialData.trainingEnd);

    setTrainingDate(start.toISOString().split("T")[0]);
    setStartTime(start.toTimeString().slice(0, 5));
    setEndTime(end.toTimeString().slice(0, 5));
    setCoachIds(initialData.coachIds);
  }, [initialData]);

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
          maxLength={30}
        />

        <Input
          type="date"
          label="Tanggal Latihan"
          value={trainingDate}
          onChange={(e) => setTrainingDate(e.target.value)}
          min={minDateStr}
          max={maxDateStr}
          required
        />

        <Input
          type="time"
          step={60}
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

        <div className="md:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Pelatih
            </label>
            <Button
              type="button"
              variant="primary"
              onClick={() => setOpenExternalCoachModal(true)}
            >
              Tambah Pelatih Dojo Lain
            </Button>
          </div>

          <div className="border border-gray-200 rounded-xl p-4 max-h-60 overflow-y-auto space-y-4">
            {/* Dojo Sendiri */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Dojo Sendiri
              </h4>
              <div className="grid md:grid-cols-2 gap-2">
                {instructors.map((coach) => (
                  <label
                    key={coach.karatekaId}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer border border-transparent hover:border-gray-100"
                  >
                    <input
                      type="checkbox"
                      checked={coachIds.includes(coach.karatekaId)}
                      onChange={() => handleToggleCoach(coach.karatekaId)}
                    />
                    <div>
                      <p className="font-medium text-sm">{coach.name}</p>
                      <BeltBadge belt={coach.belt} />
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Dojo Lain */}
            {filteredExternalInstructors.length > 0 && (
              <div className="border-t border-gray-100 pt-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Dojo Lain
                </h4>
                <div className="grid md:grid-cols-2 gap-2">
                  {filteredExternalInstructors.map((coach) => (
                    <label
                      key={coach.karatekaId}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer border border-transparent hover:border-gray-100"
                    >
                      <input
                        type="checkbox"
                        checked={coachIds.includes(coach.karatekaId)}
                        onChange={() => handleToggleCoach(coach.karatekaId)}
                      />
                      <div>
                        <p className="font-medium text-sm">{coach.name}</p>
                        <p className="text-xs text-gray-400">
                          {coach.dojo?.dojoName}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>

          <p className="text-xs text-gray-500 mt-2">
            {coachIds.length} pelatih dipilih
          </p>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-gray-900">Peserta Latihan</h3>
            <p className="text-sm text-gray-500">
              {selectedKaratekas.length} peserta dipilih
            </p>
          </div>

          <div className="flex gap-2 flex-wrap">
            <Button type="button" variant="primary" onClick={handleSelectAll}>
              Pilih Semua
            </Button>
            <Button type="button" variant="danger" onClick={handleClearAll}>
              Bersihkan
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={() => setOpenExternalModal(true)}
            >
              Tambah Peserta Dojo Lain
            </Button>
          </div>
        </div>

        <div className="max-h-96 overflow-y-auto border border-gray-200 rounded-xl p-4 space-y-6">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
              Dojo Sendiri
            </h4>
            {students.length === 0 ? (
              <p className="text-sm text-gray-400 italic pl-2">
                Tidak ada peserta
              </p>
            ) : (
              <div className="grid md:grid-cols-2 gap-3">
                {students.map((student) => (
                  <label
                    key={student.karatekaId}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={selectedKaratekas.includes(student.karatekaId)}
                      onChange={() => handleToggleKarateka(student.karatekaId)}
                    />
                    <div>
                      <p className="font-medium text-sm text-gray-800">
                        {student.name}
                      </p>
                      <p className="text-xs text-gray-400">
                        {student.dojo?.dojoName}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-gray-100 pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
              Dojo Lain
            </h4>
            {filteredExternalStudents.length === 0 ? (
              <p className="text-sm text-gray-400 italic pl-2">
                Belum ada peserta dojo lain yang ditambahkan
              </p>
            ) : (
              <div className="grid md:grid-cols-2 gap-3">
                {filteredExternalStudents.map((student) => (
                  <label
                    key={student.karatekaId}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={selectedKaratekas.includes(student.karatekaId)}
                      onChange={() => handleToggleKarateka(student.karatekaId)}
                    />
                    <div>
                      <p className="font-medium text-sm text-gray-800">
                        {student.name}
                      </p>
                      <p className="text-xs text-gray-400">
                        {student.dojo?.dojoName}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-8">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate("/dojo/latihan")}
        >
          Batal
        </Button>

        <Button type="submit" isLoading={loading}>
          {type === "create" ? "Tambah Jadwal" : "Simpan"}
        </Button>
      </div>

      {/* Modal Peserta Eksternal */}
      <AddExternalParticipantModal
        open={openExternalModal}
        dojos={dojos}
        role="MEMBER"
        alreadySelectedIds={[
          ...students.map((s) => s.karatekaId),
          ...externalStudents.map((e) => e.karatekaId),
        ]}
        onClose={() => setOpenExternalModal(false)}
        onSubmit={(items) => {
          setExternalStudents((prev) => {
            const map = new Map<string, Karateka>();
            [...prev, ...items].forEach((item) => {
              map.set(item.karatekaId, item);
            });
            return [...map.values()];
          });

          setSelectedKaratekas((prev) => [
            ...new Set([...prev, ...items.map((item) => item.karatekaId)]),
          ]);
        }}
      />

      {/* Modal Pelatih Eksternal */}
      <AddExternalParticipantModal
        open={openExternalCoachModal}
        dojos={dojos}
        role="COACH"
        alreadySelectedIds={[
          ...instructors.map((i) => i.karatekaId),
          ...externalInstructors.map((e) => e.karatekaId),
        ]}
        title="Tambah Pelatih dari Dojo Lain"
        onClose={() => setOpenExternalCoachModal(false)}
        onSubmit={(items) => {
          setExternalInstructors((prev) => {
            const map = new Map<string, Karateka>();
            [...prev, ...items].forEach((item) => {
              map.set(item.karatekaId, item);
            });
            return [...map.values()];
          });

          setCoachIds((prev) => [
            ...new Set([...prev, ...items.map((item) => item.karatekaId)]),
          ]);
        }}
      />
    </form>
  );
}
