import DojoForm from "@/components/dojo/DojoForm"; // Sesuaikan path komponen DojoForm kamu

export default function RegisterDojoPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header Halaman */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Pendaftaran Dojo Baru
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Lengkapi data di bawah untuk mendaftarkan dojo baru ke dalam sistem.
          </p>
        </div>

        {/* Form Komponen */}
        <DojoForm type="create" />
      </div>
    </div>
  );
}
