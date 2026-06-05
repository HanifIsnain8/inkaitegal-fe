import React from "react";

type Column<T> = {
  header: React.ReactNode;
  render: (row: T, index: number) => React.ReactNode;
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
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-100 bg-white">
      <table className="w-full min-w-full table-auto border-collapse text-left">
        {/* Header Tabel */}
        <thead className="bg-gray-50/75 border-b border-gray-100 backdrop-blur-sm">
          <tr>
            {columns.map((col, i) => {
              
              const isAction =
                typeof col.header === "string" &&
                ["action", "actions", "aksi", "opsi"].includes(
                  col.header.toLowerCase(),
                );

              return (
                <th
                  key={i}
                  className={`px-6 py-3.5 text-xs font-semibold tracking-wider text-gray-600 uppercase ${
                    isAction ? "text-center" : "text-left"
                  }`}
                >
                  {col.header}
                </th>
              );
            })}
          </tr>
        </thead>

        {/* Body Tabel */}
        <tbody className="divide-y divide-gray-100 bg-white">
          {data.map((row, rowIndex) => (
            <tr
              key={keyExtractor ? keyExtractor(row, rowIndex) : rowIndex}
              className="group hover:bg-gray-50/60 transition-all duration-200"
            >
              {columns.map((col, colIndex) => {
                const isAction =
                  typeof col.header === "string" &&
                  ["action", "actions", "aksi", "opsi"].includes(
                    col.header.toLowerCase(),
                  );

                return (
                  <td
                    key={colIndex}
                    className={`px-6 py-4 align-middle text-sm text-gray-600 ${
                      isAction ? "text-center" : "text-left"
                    }`}
                  >
                    <div className="transition-transform duration-200 group-hover:translate-x-[1px] group-hover:text-gray-900">
                      {col.render(row, rowIndex)}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
