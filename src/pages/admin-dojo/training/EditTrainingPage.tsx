import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import TrainingForm from "@/components/training/TrainingForm";
import { getTrainingById } from "@/services/trainingService";
import { getAllKarateka } from "@/services/karatekaService";
import { getAttendancesByTrainingId } from "@/services/attendanceService";
import type { Karateka } from "@/types/karateka";
import type { Training } from "@/types/training";
import type { Dojo } from "@/types/dojo";
import { getAllDojo } from "@/services/dojoService";
import { ArrowLeft } from "lucide-react";

export default function EditTrainingPage() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [training, setTraining] = useState<Training | null>(null);
  const [instructors, setInstructors] = useState<Karateka[]>([]);
  const [students, setStudents] = useState<Karateka[]>([]);
  const [externalStudents, setExternalStudents] = useState<Karateka[]>([]);
  const [externalInstructors, setExternalInstructors] = useState<Karateka[]>(
    [],
  );
  const [selectedParticipants, setSelectedParticipants] = useState<string[]>(
    [],
  );
  const [dojos, setDojos] = useState<Dojo[]>([]);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        setLoading(true);

        const [trainingResponse, attendanceResponse] = await Promise.all([
          getTrainingById(id),
          getAttendancesByTrainingId(id),
        ]);

        const trainingData = trainingResponse.data;
        const currentDojoId = trainingData.dojo.dojoId;

        setTraining(trainingData);

        const rawAttendances = attendanceResponse.data || [];

        const participantIds = rawAttendances.map(
          (attendance: any) => attendance.karateka.karatekaId,
        );
        setSelectedParticipants(participantIds);

        const [instructorResponse, studentResponse, dojoResponse] =
          await Promise.all([
            getAllKarateka(1, 100, undefined, currentDojoId, "ACTIVE", "COACH"),
            getAllKarateka(
              1,
              100,
              undefined,
              currentDojoId,
              "ACTIVE",
              "MEMBER",
            ),
            getAllDojo(1, 100),
          ]);

        const internalStudentsData = studentResponse.data.items || [];
        setInstructors(instructorResponse.data.items || []);
        setStudents(internalStudentsData);
        setDojos(
          (dojoResponse.data.items || []).filter(
            (dojo: Dojo) => dojo.dojoId !== currentDojoId,
          ),
        );

        // Filter peserta dari dojo lain
        const externalParticipants: Karateka[] = rawAttendances
          .map((att: any) => att.karateka)
          .filter(
            (karateka: any) =>
              karateka && karateka.dojo?.dojoId !== currentDojoId,
          );

        setExternalStudents(externalParticipants);

        // Filter pelatih dari dojo lain berdasarkan trainingData.coaches
        const externalCoaches: Karateka[] = (trainingData.coaches || []).filter(
          (coach: any) => coach && coach.dojo?.dojoId !== currentDojoId,
        );

        setExternalInstructors(externalCoaches);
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
      <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center text-gray-500">
        Memuat data latihan...
      </div>
    );
  }

  if (!training) {
    return (
      <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center text-gray-500">
        Data latihan tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Link
        to="/dojo/latihan"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Kembali
      </Link>
      <div>
        <h1 className="text-2xl font-bold">Edit Latihan</h1>
        <p className="text-sm text-gray-500">
          Perbarui informasi latihan.
        </p>
      </div>

      <TrainingForm
        type="edit"
        trainingId={training.trainingId}
        instructors={instructors}
        students={students}
        initialExternalStudents={externalStudents}
        initialExternalInstructors={externalInstructors}
        selectedParticipants={selectedParticipants}
        initialData={{
          title: training.title,
          trainingStart: training.trainingStart,
          trainingEnd: training.trainingEnd,
          coachIds: training.coaches.map((coach) => coach.karatekaId),
        }}
        dojos={dojos}
      />
    </div>
  );
}
