interface Props {
  month: number | undefined; // Diubah agar bisa menerima undefined
  year: number | undefined; // Diubah agar bisa menerima undefined
  onMonthChange: (month: number | undefined) => void;
  onYearChange: (year: number | undefined) => void;
}

export default function MonthYearFilter({
  month,
  year,
  onMonthChange,
  onYearChange,
}: Props) {
  return (
    <div className="flex gap-2">
      <select
        value={month ?? ""}
        onChange={(e) =>
          onMonthChange(e.target.value ? Number(e.target.value) : undefined)
        }
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none"
      >
        <option value="">Pilih Bulan</option>

        {Array.from({ length: 12 }, (_, i) => (
          <option key={i + 1} value={i + 1}>
            {new Date(2026, i).toLocaleString("id-ID", {
              month: "long",
            })}
          </option>
        ))}
      </select>

      <select
        value={year ?? ""}
        onChange={(e) =>
          onYearChange(e.target.value ? Number(e.target.value) : undefined)
        }
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none"
      >
        <option value="">Pilih Tahun</option>

        {Array.from({ length: 5 }, (_, i) => {
          const yearValue = new Date().getFullYear() - i;
          return (
            <option key={yearValue} value={yearValue}>
              {yearValue}
            </option>
          );
        })}
      </select>
    </div>
  );
}
