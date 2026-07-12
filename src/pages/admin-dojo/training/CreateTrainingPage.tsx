import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import TrainingForm from "@/components/training/TrainingForm";
import { getAllKarateka } from "@/services/karatekaService";
import type { Karateka } from "@/types/karateka";
import type { Dojo } from "@/types/dojo";
import { getAllDojo } from "@/services/dojoService";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function CreateTrainingPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [instructors, setInstructors] = useState<Karateka[]>([]);
  const [students, setStudents] = useState<Karateka[]>([]);
  const [dojos, setDojos] = useState<Dojo[]>([]);

  const dojoId = user?.dojo?.dojoId;

  useEffect(() => {
    if (!dojoId) return;

    const fetchData = async () => {
      try {
        setLoading(true);

        const [instructorResponse, studentResponse, dojoResponse] =
          await Promise.all([
            getAllKarateka(1, 100, undefined, dojoId, "ACTIVE", "COACH"),
            getAllKarateka(1, 100, undefined, dojoId, "ACTIVE", "MEMBER"),
            getAllDojo(1, 100),
          ]);

        setInstructors(instructorResponse.data.items);
        setStudents(studentResponse.data.items);
        setDojos(
          dojoResponse.data.items.filter(
            (dojo: Dojo) => dojo.dojoId !== dojoId,
          ),
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dojoId]);

  if (loading) {
    return (
      <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center text-gray-500">
        Memuat data latihan...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Link
        to="/dojo/jadwal"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Kembali
      </Link>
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
        dojos={dojos}
      />
    </div>
  );
}
