import React from "react";
import { Loader2 } from "lucide-react";

type Column<T> = {
  header: React.ReactNode;
  render: (row: T, index: number) => React.ReactNode;
  align?: "left" | "center" | "right";
};

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean; // Prop baru untuk loading
  keyExtractor?: (row: T, index: number) => string;
}

export default function Table<T>({
  data,
  columns,
  loading = false, // Default false
  keyExtractor,
}: TableProps<T>) {
  const getAlignClass = (align?: "left" | "center" | "right") => {
    switch (align) {
      case "left":
        return "text-left";
      case "right":
        return "text-right";
      default:
        return "text-center";
    }
  };

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-100 bg-white">
      <table className="w-full min-w-full table-auto border-collapse">
        {/* Header */}
        <thead className="bg-gray-50/75 border-b border-gray-100 backdrop-blur-sm">
          <tr>
            {columns.map((col, index) => (
              <th
                key={index}
                className={`px-6 py-3.5 text-xs font-semibold tracking-wider text-gray-600 uppercase ${getAlignClass(
                  col.align,
                )}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        {/* Body */}
        <tbody className="divide-y divide-gray-100 bg-white">
          {loading ? (
            /* Condition 1: Tampilan Saat Loading */
            <tr>
              <td colSpan={columns.length} className="px-6 py-12 text-center">
                <div className="flex flex-col items-center justify-center gap-2">
                  <Loader2 size={28} className="animate-spin text-blue-600" />
                  <span className="text-sm font-semibold text-gray-700">
                    Memuat data...
                  </span>
                </div>
              </td>
            </tr>
          ) : data.length === 0 ? (
            /* Condition 2: Jika Data Kosong */
            <tr>
              <td
                colSpan={columns.length}
                className="px-6 py-10 text-center font-semibold text-gray-700"
              >
                Tidak ada data.
              </td>
            </tr>
          ) : (
            /* Condition 3: Menampilkan Data Tabel */
            data.map((row, rowIndex) => (
              <tr
                key={
                  keyExtractor
                    ? keyExtractor(row, rowIndex)
                    : rowIndex.toString()
                }
                className="group hover:bg-gray-50 transition-all duration-200"
              >
                {columns.map((col, colIndex) => (
                  <td
                    key={colIndex}
                    className={`px-6 py-4 align-middle text-sm text-gray-600 ${getAlignClass(
                      col.align,
                    )}`}
                  >
                    <div className="transition-transform duration-200 group-hover:translate-x-[1px] group-hover:text-gray-900">
                      {col.render(row, rowIndex)}
                    </div>
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
