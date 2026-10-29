import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { getKaratekaById } from "@/services/karatekaService";
import type { Karateka } from "@/types/karateka";
import KaratekaRegister from "@/components/karateka/karatekaRegister";

export default function PendaftaranPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const dojoId = searchParams.get("dojoId") || undefined;

  const [karateka, setKarateka] = useState<Karateka | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchKarateka = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        const response = await getKaratekaById(id);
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
    return <div className="text-center p-10">Memuat data pendaftaran...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-black text-gray-950">
          Perbaiki Data Pendaftaran
        </h1>

        <p className="text-gray-500 mt-1">Perbaharui data diri Anda.</p>
      </div>

      <KaratekaRegister
        type={"registeredit"}
        karatekaId={karateka?.karatekaId || id}
        dojoId={dojoId}
        initialData={karateka || undefined}
      />
    </div>
  );
}
