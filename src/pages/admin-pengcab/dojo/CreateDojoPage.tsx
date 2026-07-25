import DojoForm from "@/components/dojo/DojoForm";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function CreateDojoPage() {
  return (
    <div className="space-y-6">
      {/* Back */}
      <Link
        to="/pusat/dojo"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        Kembali
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-gray-950">Tambah Dojo</h1>

        <p className="text-gray-500 mt-1">
          Tambahkan dojo baru beserta akun admin dojo.
        </p>
      </div>

      {/* Form */}
      <DojoForm />
    </div>
  );
}
