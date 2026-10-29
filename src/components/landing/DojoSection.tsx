import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DojoCard from "../dojo/DojoCard";
import type { Dojo } from "@/types/dojo";
import { useEffect, useState } from "react";
import { getAllDojo } from "@/services/dojoService";
import DojoMapSection from "./DojoMapSection";

export default function DojoSection() {
  const [dojos, setDojos] = useState<Dojo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDojos = async () => {
      try {
        const response = await getAllDojo(1, 3, "ACTIVE");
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
    <section id="dojo" className="py-24 bg-gray-100 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-blue-600"></div>
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Dojo INKAI
            </span>
            <div className="w-10 h-[2px] bg-blue-600"></div>
          </div>

          <h1 className="text-5xl font-black text-gray-950 tracking-tight">
            Sebaran & Daftar Dojo INKAI
          </h1>
        </div>

        {/* 2. Peta Interaktif (Narik dari GET /api/dojos/map) */}
        <div className="w-full">
          <DojoMapSection />
        </div>

        {/* 3. Cards Grid (3 Dojo Teratas) */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6">Dojo Populer</h2>

          {loading ? (
            <div className="text-center text-gray-500 py-10">
              Memuat dojo...
            </div>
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
                  location={dojo.address || "-"}
                  totalMembers={dojo.totalMembers}
                  trainingInfo={dojo.trainingInfo?.join(", ") || ""}
                  dojoStatus={dojo.dojoStatus}
                />
              ))}
            </div>
          )}
        </div>

        {/* Bottom Link */}
        <div className="flex justify-center pt-6">
          <Link
            to="/dojo"
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-blue-600 transition-colors uppercase tracking-wider group"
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
