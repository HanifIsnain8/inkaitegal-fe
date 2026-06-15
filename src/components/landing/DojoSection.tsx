import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DojoCard from "../dojo/DojoCard";
import type { Dojo } from "@/types/dojo";
import { useEffect, useState } from "react";
import { getAllDojo } from "@/services/dojoService";

export default function DojoSection() {
  const [dojos, setDojos] = useState<Dojo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDojos = async () => {
      try {
        const response = await getAllDojo(1, 3);

        setDojos(response.data.items);
      } catch (error) {
        console.error("Gagal mengambil dojo:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDojos();
  }, []);

  return (
    <section id="dojo" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-950 tracking-tight">
            Dojo Kami
          </h2>

          <div className="w-16 h-1 bg-red-600 rounded-full mx-auto mt-5"></div>
        </div>

        {/* Cards */}
        {loading ? (
          <div className="text-center text-gray-500 py-10">Memuat dojo...</div>
        ) : dojos.length === 0 ? (
          <div className="text-center text-gray-500 py-10">
            Belum ada dojo.
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {dojos.map((dojo) => (
              <DojoCard
                key={dojo.dojoId}
                id={dojo.dojoId}
                name={dojo.dojoName}
                location={dojo.location}
                totalMembers={dojo.totalMembers}
                trainingInfo={dojo.trainingInfo}
              />
            ))}
          </div>
        )}

        {/* Bottom Link */}
        <div className="flex justify-center mt-14">
          <Link
            to="/dojo"
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-red-600 transition-colors uppercase tracking-wider group"
          >
            Lihat Semua Dojo
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
