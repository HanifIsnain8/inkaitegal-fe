import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import TrainingForm from "@/components/training/TrainingForm";
import { getTrainingById } from "@/services/trainingService";
import { getAllKarateka } from "@/services/karatekaService";
import { getAttendancesByTrainingId } from "@/services/attendanceService";
import type { Karateka } from "@/types/karateka";
import type { Training } from "@/types/training";

export default function EditTrainingPage() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [training, setTraining] = useState<Training | null>(null);
  const [instructors, setInstructors] = useState<Karateka[]>([]);
  const [students, setStudents] = useState<Karateka[]>([]);
  const [selectedParticipants, setSelectedParticipants] = useState<string[]>(
    [],
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const trainingResponse = await getTrainingById(id!);

        const trainingData = trainingResponse.data;

        setTraining(trainingData);

        const attendanceResponse = await getAttendancesByTrainingId(id!);

        setSelectedParticipants(
          attendanceResponse.data.map(
            (attendance: any) => attendance.karateka.karatekaId,
          ),
        );

        const [instructorResponse, studentResponse] = await Promise.all([
          getAllKarateka(
            1,
            100,
            undefined,
            trainingData.dojo.dojoId,
            "ACTIVE",
            "COACH",
          ),
          getAllKarateka(1, 100, undefined, trainingData.dojo.dojoId, "ACTIVE", "MEMBER"),
        ]);

        setInstructors(instructorResponse.data.items);
        setStudents(studentResponse.data.items);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center">
        Memuat data latihan...
      </div>
    );
  }

  if (!training) {
    return (
      <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center">
        Data latihan tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Edit Jadwal Latihan</h1>

        <p className="text-sm text-gray-500">
          Perbarui informasi jadwal latihan.
        </p>
      </div>

      <TrainingForm
        type="edit"
        trainingId={training.trainingId}
        instructors={instructors}
        students={students}
        selectedParticipants={selectedParticipants}
        initialData={{
          title: training.title,
          trainingStart: training.trainingStart,
          trainingEnd: training.trainingEnd,
          instructorId: training.instructor.karatekaId,
        }}
      />
    </div>
  );
}
