import KaratekaForm from "@/components/karateka/KaratekaForm";

export default function CreateKaratekaPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-black text-gray-950">Tambah Anggota</h1>

        <p className="text-gray-500 mt-1">
          Tambahkan anggota baru ke dalam dojo.
        </p>
      </div>

      <KaratekaForm type="create" />
    </div>
  );
}
