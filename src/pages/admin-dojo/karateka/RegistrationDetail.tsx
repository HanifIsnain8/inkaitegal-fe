import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  UserRound,
  ShieldCheck,
  ExternalLink,
  Building2,
  AlertCircle,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import BeltBadge from "@/components/ui/BeltBadge";
import GenderBadge from "@/components/ui/GenderBadge";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

import type { Karateka } from "@/types/karateka";
import {
  getKaratekaById,
  updateKaratekaStatus,
} from "@/services/karatekaService";
import { getRoleLabel, getStatusLabel } from "@/utils/karateka";
import RejectModal from "@/components/karateka/RejectModal";
import InfoItem from "@/components/ui/InfoItem";

export default function RegistrationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [karateka, setKarateka] = useState<Karateka | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [showAcceptDialog, setShowAcceptDialog] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);

  const fetchKarateka = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const response = await getKaratekaById(id);
      setKarateka(response);
    } catch (error) {
      console.error("Gagal memuat data karateka:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKarateka();
  }, [id]);

  const handleAccept = async () => {
    if (!id) return;
    try {
      setIsSubmitting(true);
      await updateKaratekaStatus(id, {
        status: "ACTIVE",
        rejectionReason: null,
      });

      setShowAcceptDialog(false);
      navigate("/dojo/pendaftaran");
    } catch (error) {
      console.error("Gagal menerima pendaftaran:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReject = async (reason: string) => {
    if (!id) return;
    try {
      setIsSubmitting(true);
      await updateKaratekaStatus(id, {
        status: "REJECTED",
        rejectionReason: reason,
      });

      setShowRejectModal(false);
      navigate("/dojo/pendaftaran");
    } catch (error) {
      console.error("Gagal menolak pendaftaran:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6 animate-pulse p-4">
        <div className="h-10 w-48 bg-gray-200 rounded-xl" />
        <div className="h-32 bg-gray-200 rounded-2xl" />
        <div className="h-80 bg-gray-200 rounded-2xl" />
      </div>
    );
  }

  if (!karateka) {
    return (
      <div className="max-w-md mx-auto my-12 text-center bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
        <AlertCircle className="mx-auto text-red-500 mb-3" size={48} />
        <h2 className="text-lg font-bold text-gray-900">
          Data Tidak Ditemukan
        </h2>
        <p className="text-sm text-gray-500 mt-1 mb-6">
          Data pendaftar yang Anda cari mungkin telah dihapus atau tidak
          tersedia.
        </p>
        <Button
          className="w-full"
          onClick={() => navigate("/dojo/pendaftaran")}
        >
          Kembali ke Daftar Pendaftaran
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* 1. HEADER & TOP NAV */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate("/dojo/pendaftaran")}
            className="rounded-xl border border-gray-200 shadow-none hover:bg-gray-100"
          >
            <ArrowLeft size={18} />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Detail Pendaftaran
            </h1>
            <p className="text-xs text-gray-500">
              Verifikasi berkas dan keabsahan data calon anggota.
            </p>
          </div>
        </div>
      </div>

      {/* 2. HERO / PROFILE CARD */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
        <div className="flex flex-col md:flex-row items-center gap-5 text-center md:text-left">
          <div className="w-20 h-20 rounded-2xl bg-slate-100 border border-gray-200 flex items-center justify-center overflow-hidden shrink-0">
            {karateka.photoUrl ? (
              <img
                src={karateka.photoUrl}
                alt={karateka.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <UserRound size={36} className="text-gray-400" />
            )}
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <h2 className="text-xl font-bold text-gray-900">
                {karateka.name}
              </h2>
              <GenderBadge gender={karateka.gender} />
            </div>
            <p className="text-sm text-gray-500 font-mono">
              NIK: {karateka.nik || "-"}
            </p>
            <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-2">
              <BeltBadge belt={karateka.belt} />
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md">
                Role: {getRoleLabel(karateka.user.role)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end justify-center bg-gray-50 md:bg-transparent p-4 md:p-0 rounded-xl w-full md:w-auto border md:border-none border-gray-100">
          <span className="text-xs text-gray-400 mb-1">Status Pendaftaran</span>
          <Badge variant="warning">{getStatusLabel(karateka.status)}</Badge>
        </div>
      </div>

      {/* 3. ALL INFORMATION IN ONE CARD (Gabungan Data Pribadi, Ortu, Keanggotaan, & Akun) */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-100">
        {/* Sub-section A: Data Pribadi */}
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4 text-cyan-700">
            <UserRound size={18} />
            <h3 className="font-semibold text-gray-900 text-sm">
              Data Pribadi
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoItem
              label="Tempat, Tanggal Lahir"
              value={`${karateka.birthPlace}, ${formatDate(karateka.birthDate)}`}
            />
            <InfoItem
              label="Nomor Telepon"
              value={karateka.numberPhone || "-"}
            />
            <InfoItem label="Pekerjaan" value={karateka.occupation || "-"} />
            <InfoItem label="Alamat Lengkap" value={karateka.address} />
          </div>
        </div>

        {/* Sub-section B: Orang Tua / Wali */}
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4 text-cyan-700">
            <Users size={18} />
            <h3 className="font-semibold text-gray-900 text-sm">
              Data Orang Tua / Wali
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoItem
              label="Nama Orang Tua / Wali"
              value={karateka.parentName || "-"}
            />
          </div>
        </div>

        {/* Sub-section C: Keanggotaan & Akun */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-4 text-cyan-700">
                <ShieldCheck size={18} />
                <h3 className="font-semibold text-gray-900 text-sm">
                  Keanggotaan
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <InfoItem label="Nomor MSH" value={karateka.mshNumber || "-"} />
                <InfoItem
                  label="Tanggal Bergabung"
                  value={formatDate(karateka.joinedAt)}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4 text-cyan-700">
                <Building2 size={18} />
                <h3 className="font-semibold text-gray-900 text-sm">
                  Informasi Akun
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <InfoItem label="Username" value={karateka.user.username} />
                <InfoItem label="Email" value={karateka.user.email} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. DOKUMEN BERKAS */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="p-4 bg-slate-50/50 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileText size={18} className="text-cyan-600" />
            <h3 className="font-semibold text-gray-900 text-sm">
              Dokumen Berkas
            </h3>
          </div>
          <span className="text-xs text-gray-400">Format: PDF/Gambar</span>
        </div>

        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <DocumentCard
            title="Kartu Keluarga"
            description="Bukti kartu keluarga"
            url={karateka.familyCardUrl}
            required
          />

          {karateka.belt !== "WHITE_KYU_10" && (
            <DocumentCard
              title="Ijazah / Sertifikat Sabuk"
              description={`Bukti tingkatan sabuk terakhir (${karateka.belt})`}
              url={karateka.beltCertificateUrl}
              required
            />
          )}
        </div>
      </div>

      {/* 5. ACTION BAR */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-md flex items-center justify-between gap-4">
        <p className="text-xs text-gray-500 hidden sm:block">
          Pastikan semua data & dokumen sesuai sebelum mengambil keputusan.
        </p>
        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <Button variant="danger" onClick={() => setShowRejectModal(true)}>
            Tolak
          </Button>

          <Button onClick={() => setShowAcceptDialog(true)}>
            Terima Pendaftaran
          </Button>
        </div>
      </div>

      {/* MODALS */}
      <ConfirmDialog
        open={showAcceptDialog}
        title="Terima Pendaftaran?"
        description={`Apakah Anda yakin ingin menerima pendaftaran atas nama ${karateka.name}?`}
        confirmText="Ya, Terima"
        cancelText="Batal"
        onConfirm={handleAccept}
        onCancel={() => setShowAcceptDialog(false)}
        isLoading={isSubmitting}
      />

      <RejectModal
        isOpen={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        onConfirm={handleReject}
        applicantName={karateka.name}
      />
    </div>
  );
}

function DocumentCard({
  title,
  description,
  url,
  required = false,
}: {
  title: string;
  description: string;
  url?: string | null;
  required?: boolean;
}) {
  const isAvailable = Boolean(url);

  return (
    <div
      className={`flex items-center justify-between border rounded-xl p-4 transition ${
        isAvailable
          ? "border-gray-200 bg-white hover:border-cyan-300"
          : "border-red-200 bg-red-50/30"
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`p-2 rounded-lg shrink-0 ${
            isAvailable ? "bg-cyan-50 text-cyan-600" : "bg-red-50 text-red-500"
          }`}
        >
          <FileText size={20} />
        </div>
        <div>
          <p className="font-semibold text-sm text-gray-900">{title}</p>
          <p className="text-xs text-gray-500 mt-0.5">{description}</p>
          {!isAvailable && required && (
            <span className="inline-flex items-center gap-1 text-xs text-red-600 mt-1 font-medium">
              <AlertCircle size={12} /> Berkas belum diunggah
            </span>
          )}
        </div>
      </div>

      {isAvailable && (
        <a
          href={url!}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 hover:text-cyan-700 bg-cyan-50 hover:bg-cyan-100 px-3 py-2 rounded-lg transition shrink-0"
        >
          Lihat <ExternalLink size={14} />
        </a>
      )}
    </div>
  );
}

function formatDate(date?: string | null) {
  if (!date) return "-";
  return new Date(date).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
