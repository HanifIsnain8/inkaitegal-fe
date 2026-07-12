import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems: number;
  itemsPerPage: number;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage,
}: PaginationProps) {
  const from = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const to = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex flex-col md:grid md:grid-cols-3 items-center gap-4 mt-10 bg-white p-4 rounded-2xl">
      {/* Kolom 1: Keterangan Jumlah Data (Rata Kiri di Desktop) */}
      <div className="text-sm text-gray-500 text-center md:text-left">
        Menampilkan <span className="font-semibold text-gray-900">{from}</span>{" "}
        sampai <span className="font-semibold text-gray-900">{to}</span> dari{" "}
        <span className="font-semibold text-gray-900">{totalItems}</span> data
      </div>

      {/* Kolom 2: Tombol Navigasi (Selalu Centered / Di Tengah) */}
      <div className="flex items-center justify-center gap-2">
        {/* Prev */}
        <button
          onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
          disabled={currentPage === 1 || totalPages <= 1}
          className="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition disabled:opacity-40 disabled:pointer-events-none"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Numbers */}
        {totalPages > 0 &&
          [...Array(totalPages)].map((_, index) => {
            const page = index + 1;

            return (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`w-10 h-10 rounded-xl text-sm font-bold transition ${
                  currentPage === page
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            );
          })}

        {/* Next */}
        <button
          onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
          disabled={currentPage === totalPages || totalPages <= 1}
          className="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition disabled:opacity-40 disabled:pointer-events-none"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Kolom 3: Invisible Spacer (Hanya untuk penyeimbang grid agar kolom tengah presisi) */}
      <div className="hidden md:block" aria-hidden="true" />
    </div>
  );
}
