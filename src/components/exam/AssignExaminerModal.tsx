import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { getAllKarateka } from "@/services/karatekaService";
import { assignExaminer } from "@/services/examService";
import { toast } from "sonner";
import Modal from "../ui/modal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  selectedParticipantIds: string[];
  onSuccess: () => void;
}

export default function AssignExaminerModal({
  isOpen,
  onClose,
  selectedParticipantIds,
  onSuccess,
}: Props) {
  const [examiners, setExaminers] = useState<any[]>([]);
  const [selectedExaminerId, setSelectedExaminerId] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [fetchingExaminers, setFetchingExaminers] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const fetchExaminers = async () => {
        try {
          setFetchingExaminers(true);
          // Mengambil daftar karateka yang eligible menjadi penguji
          const response = await getAllKarateka(1, 100, undefined, undefined, "ACTIVE", "COACH");
          setExaminers(response.data.items || response.data || []);
        } catch (err) {
          console.error(err);
          toast.error("Gagal memuat daftar penguji.");
        } finally {
          setFetchingExaminers(false);
        }
      };
      fetchExaminers();
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedExaminerId) {
      toast.warning("Pilih penguji terlebih dahulu.");
      return;
    }

    try {
      setLoading(true);
      await assignExaminer({
        examinerId: selectedExaminerId,
        participantIds: selectedParticipantIds,
      });

      toast.success(
        `Berhasil menugaskan penguji untuk ${selectedParticipantIds.length} peserta.`,
      );
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Gagal menugaskan penguji.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Tugaskan Penguji Ujian">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <p className="text-sm text-gray-600 mb-3">
            Menugaskan penguji untuk{" "}
            <strong className="text-gray-900 font-bold">
              {selectedParticipantIds.length} peserta
            </strong>{" "}
            yang dipilih.
          </p>

          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Pilih Penguji (Sabuk Hitam/Pengcab)
          </label>
          <Select
            value={selectedExaminerId}
            onChange={(e) => setSelectedExaminerId(e.target.value)}
            disabled={fetchingExaminers}
            required
          >
            <option value="">-- Pilih Penguji --</option>
            {examiners.map((ex) => (
              <option key={ex.karatekaId} value={ex.karatekaId}>
                {ex.name} ({ex.currentBelt || "Penguji"})
              </option>
            ))}
          </Select>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button type="button" variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button type="submit" isLoading={loading}>
            Simpan
          </Button>
        </div>
      </form>
    </Modal>
  );
}
