import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DojoCard from "./DojoCard";

const dojos = [
  {
    id: 1,
    name: "Dojo GOR Tegal Selatan",
    location: "Tegal Selatan",
    members: 120,
    schedule: "Senin, Rabu, Jumat",
    time: "19:00 - 21:00",
  },
  {
    id: 2,
    name: "Dojo Adiwerna",
    location: "Adiwerna",
    members: 85,
    schedule: "Selasa & Kamis",
    time: "18:30 - 20:30",
  },
  {
    id: 3,
    name: "Dojo Sebayu",
    location: "Jl. Sebayu No. 45",
    members: 96,
    schedule: "Senin, Kamis, Sabtu",
    time: "19:00 - 21:00",
  },
];

export default function DojoSection() {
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
        <div className="grid md:grid-cols-3 gap-8">
          {dojos.map((dojo) => (
            <DojoCard
              key={dojo.id}
              id={dojo.id}
              name={dojo.name}
              location={dojo.location}
              members={dojo.members}
              schedule={dojo.schedule}
              time={dojo.time}
            />
          ))}
        </div>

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
