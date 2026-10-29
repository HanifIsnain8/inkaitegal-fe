import { useEffect, useState, useCallback } from "react";
import Table from "@/components/ui/Table";
import Pagination from "@/components/ui/Pagination";
import BeltBadge from "@/components/ui/BeltBadge";
import type { ExamDan, ExamDanStatus } from "@/types/examDan";
import type { PaginationData } from "@/types/pagination";
import { ExternalLink, CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner";
import { getExamDans, updateExamDanStatus } from "@/services/examDanService";
import RejectExamDanModal from "@/components/exam/RejectExamDanModal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { useAuth } from "@/context/AuthContext";

type TabType = "PENDING" | "APPROVED" | "REJECTED";

export default function AdminExamDanPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>("PENDING");
  const [examDans, setExamDans] = useState<ExamDan[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  // State Verifikasi & Dialog
  const [selectedExamDanId, setSelectedExamDanId] = useState<string | null>(
    null,
  );
  const [openRejectModal, setOpenRejectModal] = useState<boolean>(false);
  const [openApproveModal, setOpenApproveModal] = useState<boolean>(false);

  // Fetch Data
  const fetchExamDanRequests = useCallback(async () => {
    try {
      setLoading(true);

      const response = await getExamDans({
        page,
        limit: 10,
        status: activeTab as ExamDanStatus,
        dojoId: user?.dojo?.dojoId,
      });

      setExamDans(response.data.items);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error(error);

      toast.error("Gagal memuat data pengajuan Ujian Dan.");
    } finally {
      setLoading(false);
    }
  }, [page, activeTab, user?.dojo?.dojoId]);

  useEffect(() => {
    fetchExamDanRequests();
  }, [fetchExamDanRequests]);

  // Handle pergantian Tab
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setPage(1);
  };

  // Trigger Modal Approve
  const handleOpenApproveModal = (id: string) => {
    setSelectedExamDanId(id);
    setOpenApproveModal(true);
  };

  // Handle Action Approve Submit
  const handleApproveSubmit = async () => {
    if (!selectedExamDanId) return;

    try {
      await updateExamDanStatus(selectedExamDanId, {
        status: "APPROVED",
      });

      toast.success("Pengajuan Ujian Dan berhasil disetujui");
      setOpenApproveModal(false);
      setSelectedExamDanId(null);

      fetchExamDanRequests();
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Gagal memproses verifikasi",
      );
    }
  };

  // Trigger Modal Reject
  const handleOpenRejectModal = (id: string) => {
    setSelectedExamDanId(id);
    setOpenRejectModal(true);
  };

  // Handle Action Reject Submit
  const handleRejectSubmit = async (reason: string) => {
    if (!selectedExamDanId) return;

    try {
      await updateExamDanStatus(selectedExamDanId, {
        status: "REJECTED",
        rejectionReason: reason,
      });

      toast.success("Pengajuan Ujian Dan berhasil ditolak");

      setOpenRejectModal(false);
      setSelectedExamDanId(null);

      fetchExamDanRequests();
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Gagal memproses verifikasi",
      );
    }
  };

  const limit = pagination?.limit ?? 10;
  const currentPage = pagination?.page ?? 1;

  // Definisi Kolom Tabel
  const columns = [
    {
      header: "No",
      render: (_: ExamDan, index: number) =>
        (currentPage - 1) * limit + index + 1,
    },

    {
      header: "Nama Karateka",
      align: "left" as const,
      render: (item: ExamDan) => item.karateka?.name || "-",
    },

    {
      header: "Tingkatan Dan",
      render: (item: ExamDan) => <BeltBadge belt={item.danLevel} />,
    },

    {
      header: "Tanggal Ujian",
      render: (item: ExamDan) =>
        item.examDate
          ? new Date(item.examDate).toLocaleDateString("id-ID", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })
          : "-",
    },

    {
      header: "Lokasi",
      align: "left" as const,
      render: (item: ExamDan) => item.location || "-",
    },

    {
      header: "Sertifikat",
      render: (item: ExamDan) =>
        item.certificateUrl ? (
          <a
            href={item.certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 hover:underline font-medium"
            title="Lihat Sertifikat"
          >
            <ExternalLink size={14} />
          </a>
        ) : (
          <span className="text-xs text-gray-400 italic">Tidak ada</span>
        ),
    },

    {
      header: "Status",
      render: (item: ExamDan) => {
        const statusClass =
          item.status === "APPROVED"
            ? "bg-green-100 text-green-700"
            : item.status === "REJECTED"
              ? "bg-red-100 text-red-700"
              : "bg-yellow-100 text-yellow-700";

        const statusLabel =
          item.status === "APPROVED"
            ? "Disetujui"
            : item.status === "REJECTED"
              ? "Ditolak"
              : "Menunggu";

        return (
          <div className="flex flex-col items-center gap-1">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClass}`}
            >
              {statusLabel}
            </span>

            {item.status === "REJECTED" && item.rejectionReason && (
              <span
                className="text-[11px] text-red-600 max-w-[150px] truncate"
                title={item.rejectionReason}
              >
                Ket: {item.rejectionReason}
              </span>
            )}
          </div>
        );
      },
    },

    {
      header: "Keterangan",
      align: "left" as const,
      render: (item: ExamDan) => item.rejectionReason || "-",
    },

    {
      header: "Aksi",
      render: (item: ExamDan) =>
        item.status === "PENDING" ? (
          <div className="flex items-center justify-center gap-2">
            {/* Approve */}
            <button
              onClick={() => handleOpenApproveModal(item.examDanId)}
              className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
              title="Setujui"
            >
              <CheckCircle size={18} />
            </button>

            {/* Reject */}
            <button
              onClick={() => handleOpenRejectModal(item.examDanId)}
              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Tolak"
            >
              <XCircle size={18} />
            </button>
          </div>
        ) : (
          <span className="text-xs text-gray-400">-</span>
        ),
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Verifikasi Ujian DAN
          </h1>

          <p className="text-sm text-gray-500">
            Kelola pengajuan ujian DAN dari karateka.
          </p>
        </div>
      </div>

      {/* Container Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {/* Filter Tab Status */}
        <div className="p-4 border-b border-gray-100 flex gap-2">
          {(["PENDING", "APPROVED", "REJECTED"] as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`pb-3 px-4 font-medium text-sm border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab === "PENDING" && "Menunggu Verifikasi"}

              {tab === "APPROVED" && "Disetujui"}

              {tab === "REJECTED" && "Ditolak"}
            </button>
          ))}
        </div>

        {/* Table */}
        <Table
          data={examDans}
          columns={columns}
          loading={loading}
          keyExtractor={(item) => item.examDanId}
        />

        {/* Pagination */}
        {pagination && pagination.totalItems > 0 && (
          <div className="p-6 border-t border-gray-100">
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={setPage}
              totalItems={pagination.totalItems}
              itemsPerPage={pagination.limit}
            />
          </div>
        )}
      </div>

      {/* Dialog Konfirmasi Persetujuan */}
      <ConfirmDialog
        open={openApproveModal}
        title="Konfirmasi Persetujuan"
        description="Apakah Anda yakin ingin menyetujui pengajuan ujian DAN ini?"
        confirmText="Setujui"
        cancelText="Batal"
        onConfirm={handleApproveSubmit}
        onCancel={() => {
          setOpenApproveModal(false);
          setSelectedExamDanId(null);
        }}
      />

      {/* Modal Penolakan */}
      <RejectExamDanModal
        open={openRejectModal}
        onClose={() => {
          setOpenRejectModal(false);
          setSelectedExamDanId(null);
        }}
        onSubmit={handleRejectSubmit}
      />
    </div>
  );
}
