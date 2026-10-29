import { Eye, Trash2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import type { Belt } from "@/types/karateka";

interface StepDocumentProps {
  type: "register" | "registeredit";
  belt: Belt;
  familyCard: File | null;
  setFamilyCard: (file: File | null) => void;
  familyCardPreview: string;
  setFamilyCardPreview: (url: string) => void;
  beltCertificate: File | null;
  setBeltCertificate: (file: File | null) => void;
  beltCertificatePreview: string;
  setBeltCertificatePreview: (url: string) => void;
  setActiveModalImage: (data: { url: string; title: string } | null) => void;
}

export function StepDocument(props: StepDocumentProps) {
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFile: (file: File | null) => void,
    setPreview: (url: string) => void,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
    const maxSize = 500 * 1024; // 500 KB

    if (!allowedTypes.includes(file.type)) {
      toast.error("Format berkas harus berupa gambar (JPG atau PNG)");
      e.target.value = "";
      return;
    }

    if (file.size > maxSize) {
      toast.error("Ukuran berkas maksimal 500 KB");
      e.target.value = "";
      return;
    }

    setPreview(URL.createObjectURL(file));
    setFile(file);
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      <div className="border-b border-gray-100 pb-2">
        <h3 className="font-semibold text-gray-900 text-base">
          Dokumen Pendukung
        </h3>
        <p className="text-xs text-gray-500">
          Unggah dokumen pendukung sesuai ketentuan.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-start">
        {/* Kartu Keluarga */}
        <div>
          <div className="flex justify-between items-baseline mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Kartu Keluarga{" "}
              {props.type === "register" && (
                <span className="text-red-500">*</span>
              )}
            </label>
            <span className="text-[11px] text-gray-400">
              Format: JPG, PNG (Maks. 500 KB)
            </span>
          </div>

          <div className="space-y-3">
            <input
              type="file"
              accept="image/png, image/jpeg, image/jpg"
              onChange={(e) =>
                handleFileChange(
                  e,
                  props.setFamilyCard,
                  props.setFamilyCardPreview,
                )
              }
              required={props.type === "register"}
              className="block w-full text-xs text-gray-500 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 file:cursor-pointer cursor-pointer border border-gray-200 rounded-xl p-1 transition-all"
            />

            {props.familyCardPreview && (
              <div className="relative group border border-gray-200 rounded-2xl p-2 bg-gray-50/50 hover:border-gray-300 transition-all shadow-sm">
                <div className="relative h-44 w-full rounded-xl overflow-hidden bg-gray-900/5 flex items-center justify-center">
                  <img
                    src={props.familyCardPreview}
                    alt="Preview Kartu Keluarga"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                    <button
                      type="button"
                      onClick={() =>
                        props.setActiveModalImage({
                          url: props.familyCardPreview,
                          title: "Kartu Keluarga",
                        })
                      }
                      className="p-2 bg-white/90 hover:bg-white text-gray-800 rounded-lg text-xs font-semibold shadow-sm transition-transform active:scale-95 flex items-center gap-1.5"
                    >
                      <Eye size={14} /> Lihat Penuh
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        props.setFamilyCard(null);
                        props.setFamilyCardPreview("");
                      }}
                      className="p-2 bg-red-500/90 hover:bg-red-600 text-white rounded-lg text-xs font-semibold shadow-sm transition-transform active:scale-95 flex items-center gap-1.5"
                    >
                      <Trash2 size={14} /> Hapus
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between px-2 pt-2 text-[11px] text-gray-500">
                  <span className="truncate max-w-[180px] font-medium text-gray-700">
                    {props.familyCard
                      ? props.familyCard.name
                      : "Kartu Keluarga Tersimpan"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    <CheckCircle2 size={12} /> Siap
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sertifikat Sabuk Terakhir */}
        {props.belt !== "WHITE_KYU_10" && (
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Sertifikat Sabuk Terakhir{" "}
                <span className="text-red-500">*</span>
              </label>
              <span className="text-[11px] text-gray-400">
                Format: JPG, PNG (Maks. 500 KB)
              </span>
            </div>
            <div className="space-y-3">
              <input
                type="file"
                accept="image/png, image/jpeg, image/jpg"
                required={props.type === "register"}
                onChange={(e) =>
                  handleFileChange(
                    e,
                    props.setBeltCertificate,
                    props.setBeltCertificatePreview,
                  )
                }
                className="block w-full text-xs text-gray-500 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 file:cursor-pointer cursor-pointer border border-gray-200 rounded-xl p-1 transition-all"
              />

              {props.beltCertificatePreview && (
                <div className="relative group border border-gray-200 rounded-2xl p-2 bg-gray-50/50 hover:border-gray-300 transition-all shadow-sm">
                  <div className="relative h-44 w-full rounded-xl overflow-hidden bg-gray-900/5 flex items-center justify-center">
                    <img
                      src={props.beltCertificatePreview}
                      alt="Preview Sertifikat Sabuk"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                      <button
                        type="button"
                        onClick={() =>
                          props.setActiveModalImage({
                            url: props.beltCertificatePreview,
                            title: "Sertifikat Sabuk Terakhir",
                          })
                        }
                        className="p-2 bg-white/90 hover:bg-white text-gray-800 rounded-lg text-xs font-semibold shadow-sm transition-transform active:scale-95 flex items-center gap-1.5"
                      >
                        <Eye size={14} /> Lihat Penuh
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          props.setBeltCertificate(null);
                          props.setBeltCertificatePreview("");
                        }}
                        className="p-2 bg-red-500/90 hover:bg-red-600 text-white rounded-lg text-xs font-semibold shadow-sm transition-transform active:scale-95 flex items-center gap-1.5"
                      >
                        <Trash2 size={14} /> Hapus
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-2 pt-2 text-[11px] text-gray-500">
                    <span className="truncate max-w-[180px] font-medium text-gray-700">
                      {props.beltCertificate
                        ? props.beltCertificate.name
                        : "Sertifikat Sabuk Tersimpan"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                      <CheckCircle2 size={12} /> Siap
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
