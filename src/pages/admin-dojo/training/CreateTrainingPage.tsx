import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import TrainingForm from "@/components/training/TrainingForm";
import { getAllKarateka } from "@/services/karatekaService";
import type { Karateka } from "@/types/karateka";

export default function CreateTrainingPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [instructors, setInstructors] = useState<Karateka[]>([]);
  const [students, setStudents] = useState<Karateka[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [instructorResponse, studentResponse] = await Promise.all([
          getAllKarateka(1, 100, undefined, user?.dojo?.dojoId!, "ACTIVE", "COACH"),
          getAllKarateka(1, 100, undefined, user?.dojo?.dojoId!, "ACTIVE", "MEMBER"),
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
  }, [user]);

  if (loading) {
    return (
      <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center">
        Memuat data latihan...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Tambah Jadwal Latihan</h1>

        <p className="text-sm text-gray-500">
          Tambahkan jadwal latihan baru untuk dojo.
        </p>
      </div>

      <TrainingForm
        type="create"
        instructors={instructors}
        students={students}
      />
    </div>
  );
}
