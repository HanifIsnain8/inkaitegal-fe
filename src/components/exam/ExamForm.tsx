import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";
import { createExam, updateExam } from "@/services/examService";
import { Select } from "../ui/Select";
import type { ExamStatus, Semester } from "@/types/exam";

interface Props {
  type: "create" | "edit";
  examId?: string;
  initialData?: {
    title: string;
    semester: Semester;
    year: number;
    location: string;
    examDate: string;
    registrationStart: string;
    registrationEnd: string;
    status?: ExamStatus;
  };
}

export default function ExamForm({ type, examId, initialData }: Props) {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const minYear = 2026;
  const currentYear = new Date().getFullYear();
  const maxYear = Math.max(minYear, currentYear);
  const availableYears = Array.from(
    { length: maxYear - minYear + 1 },
    (_, i) => minYear + i,
  );

  const [title, setTitle] = useState("");
  const [semester, setSemester] = useState<Semester>("SEMESTER_ONE");
  const [year, setYear] = useState<number>(currentYear);
  const [location, setLocation] = useState("");
  const [examDate, setExamDate] = useState("");
  const [registrationStart, setRegistrationStart] = useState("");
  const [registrationEnd, setRegistrationEnd] = useState("");
  const [status, setStatus] = useState<ExamStatus>("DRAFT");

  useEffect(() => {
    if (!initialData) return;

    setTitle(initialData.title);
    setSemester(initialData.semester);
    setYear(initialData.year);
    setLocation(initialData.location);

    setExamDate(initialData.examDate.split("T")[0]);
    setRegistrationStart(initialData.registrationStart.split("T")[0]);
    setRegistrationEnd(initialData.registrationEnd.split("T")[0]);

    if (initialData.status) {
      setStatus(initialData.status);
    }
  }, [initialData]);

  // Cek apakah status awal sudah pernah dipublikasi (OPEN/CLOSED)
  const isAlreadyPublished =
    initialData?.status === "OPEN" || initialData?.status === "CLOSED";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      // Validasi: Cegah mengubah status ke DRAFT jika status sebelumnya sudah OPEN/CLOSED
      if (isAlreadyPublished && status === "DRAFT") {
        toast.error(
          "Status ujian yang sudah OPEN atau CLOSED tidak dapat dikembalikan ke DRAFT.",
        );
        return;
      }

      // Validasi urutan tanggal
      const start = new Date(registrationStart);
      const end = new Date(registrationEnd);
      const exam = new Date(examDate);

      if (start > end) {
        toast.error(
          "Tanggal mulai pendaftaran tidak boleh melebihi tanggal selesai pendaftaran.",
        );
        return;
      }

      // Validasi: Tanggal ujian harus LEBIH DARI (setelah) tanggal pendaftaran & penutupan pendaftaran
      if (exam <= start) {
        toast.error("Tanggal ujian harus setelah tanggal mulai pendaftaran.");
        return;
      }

      if (exam <= end) {
        toast.error(
          "Tanggal ujian harus lebih dari (setelah) tanggal selesai pendaftaran.",
        );
        return;
      }

      if (type === "create") {
        // Mode Create: Kirim seluruh data
        const payload = {
          title,
          semester,
          year,
          location,
          examDate: new Date(examDate).toISOString(),
          registrationStart: new Date(registrationStart).toISOString(),
          registrationEnd: new Date(registrationEnd).toISOString(),
          status,
        };

        await createExam(payload);
        toast.success("Ujian berhasil ditambahkan");
      } else {
        // Mode Edit: Filter dan kirim HANYA field yang nilainya berubah
        const payload: Record<string, any> = {};

        if (initialData) {
          if (title !== initialData.title) payload.title = title;
          if (semester !== initialData.semester) payload.semester = semester;
          if (year !== initialData.year) payload.year = year;
          if (location !== initialData.location) payload.location = location;

          const currentExamDateIso = new Date(examDate).toISOString();
          if (
            new Date(initialData.examDate).toISOString() !== currentExamDateIso
          ) {
            payload.examDate = currentExamDateIso;
          }

          const currentStartIso = new Date(registrationStart).toISOString();
          if (
            new Date(initialData.registrationStart).toISOString() !==
            currentStartIso
          ) {
            payload.registrationStart = currentStartIso;
          }

          const currentEndIso = new Date(registrationEnd).toISOString();
          if (
            new Date(initialData.registrationEnd).toISOString() !==
            currentEndIso
          ) {
            payload.registrationEnd = currentEndIso;
          }

          if (status !== initialData.status) payload.status = status;
        }

        // Cek jika tidak ada field yang diubah sama sekali
        if (Object.keys(payload).length === 0) {
          toast.info("Tidak ada perubahan data.");
          setLoading(false);
          return;
        }

        await updateExam(examId!, payload);
        toast.success("Ujian berhasil diperbarui");
      }

      navigate("/pusat/ujian");
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data?.message || "Gagal menyimpan ujian.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-gray-100 p-8"
    >
      <div className="grid md:grid-cols-2 gap-6">
        <Input
          label="Judul Ujian"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Contoh: Ujian Kyu Semester 2 tahun 2026"
          maxLength={100}
          required
        />

        <Select
          label="Semester"
          value={semester}
          onChange={(e) => setSemester(e.target.value as Semester)}
          required
        >
          <option value="SEMESTER_ONE">Semester 1</option>
          <option value="SEMESTER_TWO">Semester 2</option>
        </Select>

        {/* Mengubah Input angka menjadi Dropdown Select terbatas */}
        <Select
          label="Tahun"
          value={String(year)}
          onChange={(e) => setYear(Number(e.target.value))}
          required
        >
          {availableYears.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </Select>

        <Input
          label="Lokasi"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
          maxLength={100}
        />

        <Input
          type="date"
          label="Tanggal Ujian"
          value={examDate}
          min={registrationEnd || registrationStart || undefined}
          onChange={(e) => setExamDate(e.target.value)}
          required
        />

        <Select
          label="Status Ujian"
          value={status}
          onChange={(e) => setStatus(e.target.value as ExamStatus)}
          required
        >
          {/* Sembunyikan DRAFT jika status awal sudah OPEN/CLOSED */}
          {!isAlreadyPublished && <option value="DRAFT">Draft</option>}
          <option value="OPEN">Dibuka</option>
          {type === "edit" && <option value="CLOSED">Ditutup</option>}
        </Select>

        <Input
          type="date"
          label="Mulai Pendaftaran"
          value={registrationStart}
          onChange={(e) => setRegistrationStart(e.target.value)}
          required
        />

        <Input
          type="date"
          label="Selesai Pendaftaran"
          value={registrationEnd}
          min={registrationStart || undefined} // HTML5 min date dari registrationStart
          onChange={(e) => setRegistrationEnd(e.target.value)}
          required
        />
      </div>

      <div className="flex justify-end gap-3 mt-8">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate("/pusat/ujian")}
        >
          Batal
        </Button>

        <Button type="submit" isLoading={loading}>
          {type === "create" ? "Tambah Ujian" : "Simpan Perubahan"}
        </Button>
      </div>
    </form>
  );
}
