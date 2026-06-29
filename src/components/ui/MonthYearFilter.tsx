interface Props {
  month: number;
  year: number;
  onMonthChange: (month: number) => void;
  onYearChange: (year: number) => void;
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
        value={month}
        onChange={(e) => onMonthChange(Number(e.target.value))}
        className="border border-gray-300 rounded-lg px-3 py-2"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <option key={i + 1} value={i + 1}>
            {new Date(2026, i).toLocaleString("id-ID", {
              month: "long",
            })}
          </option>
        ))}
      </select>

      <select
        value={year}
        onChange={(e) => onYearChange(Number(e.target.value))}
        className="border border-gray-300 rounded-lg px-3 py-2"
      >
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
