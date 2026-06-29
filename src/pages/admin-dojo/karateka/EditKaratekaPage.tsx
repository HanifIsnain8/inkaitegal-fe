import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import KaratekaForm from "@/components/karateka/KaratekaForm";
import { getKaratekaById } from "@/services/karatekaService";
import type { Karateka } from "@/types/karateka";

export default function EditKaratekaPage() {
  const { id } = useParams();
  const [karateka, setKarateka] = useState<Karateka | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchKarateka = async () => {
      try {
        const response = await getKaratekaById(id!);

        setKarateka(response);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchKarateka();
  }, [id]);

  if (loading) {
    return <div className="text-center p-10">Memuat anggota...</div>;
  }

  if (!karateka) {
    return <div className="text-center p-10">Anggota tidak ditemukan.</div>;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-black text-gray-950">Edit Anggota</h1>

        <p className="text-gray-500 mt-1">Perbarui data anggota dojo.</p>
      </div>

      <KaratekaForm
        type="edit"
        karatekaId={karateka.karatekaId}
        initialData={{
          name: karateka.name,
          gender: karateka.gender,
          birthDate: karateka.birthDate,
          address: karateka.address,
          numberPhone: karateka.numberPhone,
          parentName: karateka.parentName,
          parentPhone: karateka.parentPhone,
          belt: karateka.belt,
          role: karateka.role,
          joinedAt: karateka.joinedAt,
        }}
      />
    </div>
  );
}
