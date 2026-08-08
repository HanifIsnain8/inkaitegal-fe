import { useEffect, useMemo, useState } from "react";
import { Search, X, Users, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getAllKarateka } from "@/services/karatekaService";
import type { Dojo } from "@/types/dojo";
import type { Karateka } from "@/types/karateka";

interface Props {
  open: boolean;
  dojos: Dojo[];
  role?: "MEMBER" | "COACH";
  title?: string;
  alreadySelectedIds?: string[]; // <-- TAMBAHKAN PROP INI
  onClose: () => void;
  onSubmit: (karateka: Karateka[]) => void;
}

export default function AddExternalParticipantModal({
  open,
  dojos,
  role = "MEMBER",
  title,
  alreadySelectedIds = [], // <-- DEFAULT EMPTY ARRAY
  onClose,
  onSubmit,
}: Props) {
  const [dojoId, setDojoId] = useState("");
  const [search, setSearch] = useState("");
  const [karateka, setKarateka] = useState<Karateka[]>([]);
  const [selected, setSelected] = useState<Karateka[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) {
      setDojoId("");
      setSearch("");
      setKarateka([]);
      setSelected([]);
    }
  }, [open]);

  useEffect(() => {
    const fetchKarateka = async () => {
      if (!dojoId) {
        setKarateka([]);
        return;
      }

      try {
        setLoading(true);

        const response = await getAllKarateka(
          1,
          100,
          undefined,
          dojoId,
          "ACTIVE",
          role,
        );

        setKarateka(response.data.items);
      } finally {
        setLoading(false);
      }
    };

    fetchKarateka();
  }, [dojoId, role]);

  // UPDATE FILTER: Kecualikan karateka yang sudah ada di alreadySelectedIds
  const filtered = useMemo(() => {
    return karateka
      .filter((k) => !alreadySelectedIds.includes(k.karatekaId)) // <-- FILTER DI SINI
      .filter((k) => k.name.toLowerCase().includes(search.toLowerCase()));
  }, [karateka, search, alreadySelectedIds]);

  const toggle = (item: Karateka) => {
    setSelected((prev) =>
      prev.some((i) => i.karatekaId === item.karatekaId)
        ? prev.filter((i) => i.karatekaId !== item.karatekaId)
        : [...prev, item],
    );
  };

  if (!open) return null;

  const defaultTitle =
    role === "COACH"
      ? "Tambah Pelatih dari Dojo Lain"
      : "Tambah Peserta dari Dojo Lain";

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4 transition-all">
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-100 flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5 bg-slate-50/50 rounded-t-2xl">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Users size={22} className="text-slate-500" />
              {title || defaultTitle}
            </h2>
            <p className="text-xs text-slate-500">
              Pilih asal dojo terlebih dahulu, kemudian tentukan daftar anggota.
            </p>
          </div>

          <button
            onClick={onClose}
            className="h-8 w-8 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 flex items-center justify-center transition-colors focus:outline-none"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Pilih Asal Dojo
              </label>
              <select
                value={dojoId}
                onChange={(e) => setDojoId(e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm transition-all focus:border-slate-400 focus:outline-none"
              >
                <option value="">Pilih Dojo</option>
                {dojos.map((dojo) => (
                  <option key={dojo.dojoId} value={dojo.dojoId}>
                    {dojo.dojoName}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Cari Nama
              </label>
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3.5 top-3.5 text-slate-400"
                />
                <input
                  className="w-full h-11 rounded-xl border border-slate-200 pl-10 pr-3 text-sm placeholder:text-slate-400 transition-all focus:border-slate-400 focus:outline-none"
                  placeholder={
                    dojoId
                      ? "Ketik nama karateka..."
                      : "Silahkan pilih dojo dahulu"
                  }
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  disabled={!dojoId}
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Daftar Karateka
              </label>
              {selected.length > 0 && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <CheckCircle2 size={12} /> {selected.length} Terpilih
                </span>
              )}
            </div>

            <div className="border border-slate-200 rounded-xl max-h-64 overflow-y-auto bg-slate-50/30 divide-y divide-slate-100">
              {loading ? (
                <div className="p-12 text-center text-sm text-slate-500 font-medium">
                  <div className="animate-pulse flex flex-col items-center gap-2">
                    <div className="h-4 w-24 bg-slate-200 rounded"></div>
                    <span>Memuat data karateka...</span>
                  </div>
                </div>
              ) : !dojoId ? (
                <div className="p-12 text-center text-sm text-slate-400 bg-slate-50/50">
                  Pilih kriteria dojo untuk memunculkan daftar anggota
                </div>
              ) : filtered.length === 0 ? (
                <div className="p-12 text-center text-sm text-slate-400">
                  Tidak ada anggota yang memenuhi pencarian.
                </div>
              ) : (
                filtered.map((item) => {
                  const isChecked = selected.some(
                    (i) => i.karatekaId === item.karatekaId,
                  );
                  return (
                    <label
                      key={item.karatekaId}
                      className={`flex items-center gap-3.5 px-4 py-3.5 cursor-pointer transition-colors ${
                        isChecked ? "bg-slate-50" : "hover:bg-slate-50/60"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggle(item)}
                        className="h-4 w-4 rounded text-slate-900 border-slate-300 focus:ring-slate-500"
                      />
                      <div className="flex-1">
                        <p
                          className={`text-sm font-medium transition-colors ${
                            isChecked
                              ? "text-slate-900 font-semibold"
                              : "text-slate-700"
                          }`}
                        >
                          {item.name}
                        </p>
                      </div>
                    </label>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-100 p-6 bg-slate-50/30 rounded-b-2xl">
          <Button
            variant="outline"
            onClick={onClose}
            type="button"
            className="rounded-xl px-5 h-10 text-sm"
          >
            Batal
          </Button>

          <Button
            type="button"
            className="rounded-xl px-5 h-10 text-sm"
            onClick={() => {
              onSubmit(selected);
              onClose();
            }}
            disabled={selected.length === 0}
          >
            Sematkan Anggota
          </Button>
        </div>
      </div>
    </div>
  );
}
