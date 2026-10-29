import KaratekaRegister from "@/components/karateka/karatekaRegister";
import { useLocation, useParams } from "react-router-dom";

export default function RegisterPage() {
  const location = useLocation();
  const { dojoId } = useParams<{ dojoId: string }>();
  const dojoName = location.state?.dojoName;

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      {/* Header Halaman Pendaftaran */}
      <div className="max-w-6xl mx-auto mb-6 text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Formulir Pendaftaran Anggota {dojoName ? `${dojoName}` : ""}
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Isi data diri lengkap Anda untuk mendaftar sebagai anggota karateka
          baru.
        </p>
      </div>

      <KaratekaRegister type="register" dojoId={dojoId} />
    </div>
  );
}
