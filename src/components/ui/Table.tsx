import React from "react";

type Column<T> = {
  header: React.ReactNode;
  render: (row: T, index: number) => React.ReactNode;
  align?: "left" | "center" | "right";
};

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  keyExtractor?: (row: T, index: number) => string;
}

export default function Table<T>({
  data,
  columns,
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
                className="px-6 py-3.5 text-xs font-semibold tracking-wider text-gray-600 uppercase text-center"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        {/* Body */}
        <tbody className="divide-y divide-gray-100 bg-white">
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-6 py-10 text-center text-sm text-gray-500"
              >
                Tidak ada data.
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr
                key={
                  keyExtractor
                    ? keyExtractor(row, rowIndex)
                    : rowIndex.toString()
                }
                className="group hover:bg-gray-200  transition-all duration-200"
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
