import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import KaratekaForm from "@/components/karateka/KaratekaForm";
import { getKaratekaById } from "@/services/karatekaService";
import type { Karateka } from "@/types/karateka";
import { ArrowLeft } from "lucide-react";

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
      <Link
        to="/dojo/anggota"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Kembali
      </Link>
      <div>
        <h1 className="text-3xl font-black text-gray-950">Edit Anggota</h1>

        <p className="text-gray-500 mt-1">Perbarui data anggota dojo.</p>
      </div>

      <KaratekaForm
        type="edit"
        karatekaId={karateka.karatekaId}
        initialData={{
          name: karateka.name,
          nik: karateka.nik,
          photoUrl: karateka.photoUrl,
          gender: karateka.gender,
          birthPlace: karateka.birthPlace,
          birthDate: karateka.birthDate,
          address: karateka.address,
          numberPhone: karateka.numberPhone,
          parentName: karateka.parentName,
          parentPhone: karateka.parentPhone,
          belt: karateka.belt,
          mshNumber: karateka.mshNumber,
          role: karateka.role,
          joinedAt: karateka.joinedAt,
        }}
      />
    </div>
  );
}
