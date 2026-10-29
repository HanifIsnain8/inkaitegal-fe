import KaratekaForm from "@/components/karateka/KaratekaForm";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function CreateKaratekaPage() {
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
        <h1 className="text-3xl font-black text-gray-950">Tambah Karateka</h1>

        <p className="text-gray-500 mt-1">
          Tambahkan karateka baru ke dalam dojo.
        </p>
      </div>

      <KaratekaForm type="create" />
    </div>
  );
}
