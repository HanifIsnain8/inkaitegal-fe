import { Link } from "react-router-dom";
import { MapPin, CalendarDays, ArrowRight } from "lucide-react";
import type { DojoStatus } from "@/types/dojo";

interface DojoCardProps {
  id: string;
  name: string;
  location: string;
  totalMembers: number | null;
  trainingInfo?: string | null;
  dojoStatus: DojoStatus;
}

export default function DojoCard({
  id,
  name,
  location,
  totalMembers,
  trainingInfo,
  dojoStatus,
}: DojoCardProps) {
  return (
    <Link
      to={`/dojo/${id}`}
      className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 p-8 flex flex-col h-full relative overflow-hidden"
    >
      {/* Top Accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

      {/* Top */}
      <div className="mb-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-black text-gray-950 leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
            {name}
          </h3>

          <span
            className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold ${
              dojoStatus === "ACTIVE"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {dojoStatus === "ACTIVE" ? "Aktif" : "Tidak Aktif"}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100 mt-3">
          <MapPin size={12} className="text-blue-500" />

          {location}
        </span>
      </div>

      {/* Schedule */}
      <div className="bg-gray-50 rounded-2xl p-4 flex items-start gap-3.5 mb-2 border border-gray-100/50">
        <div className="mt-0.5 text-blue-600 shrink-0">
          <CalendarDays size={20} />
        </div>

        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">
            Jadwal & Waktu Latihan
          </p>

          <p className="text-gray-800 font-semibold text-sm leading-relaxed">
            {trainingInfo || "-"}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto pt-5 border-t border-gray-100 flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black mb-0.5">
            Total Anggota
          </p>

          <h4 className="text-lg font-black text-gray-950 tracking-tight">
            {totalMembers !== null ? totalMembers : "-"}{" "}
            <span className="text-xs font-medium text-gray-500">Karateka</span>
          </h4>
        </div>

        {/* Arrow */}
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gray-900 text-white group-hover:bg-blue-600 transition-colors duration-200">
          <ArrowRight
            size={18}
            className="group-hover:translate-x-0.5 transition-transform"
          />
        </div>
      </div>
    </Link>
  );
}
