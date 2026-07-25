import { useMemo } from "react";

interface Props {
  month: number | undefined;
  year: number | undefined;
  onMonthChange: (month: number | undefined) => void;
  onYearChange: (year: number | undefined) => void;
}

const MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export default function MonthYearFilter({
  month,
  year,
  onMonthChange,
  onYearChange,
}: Props) {
  const currentYear = new Date().getFullYear(); // Tahun saat ini (2026)
  const START_YEAR = 2026; // Batas tahun minimal

  // Membaut opsi dari tahun saat ini turun sampai tahun 2025
  const yearOptions = useMemo(() => {
    // Jika tahun saat ini lebih kecil dari 2025, default ke 2025 saja
    const length = Math.max(1, currentYear - START_YEAR + 1);
    return Array.from({ length }, (_, i) => currentYear - i);
  }, [currentYear]);

  return (
    <div className="flex gap-2">
      <select
        value={month ?? ""}
        onChange={(e) =>
          onMonthChange(e.target.value ? Number(e.target.value) : undefined)
        }
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Pilih Bulan</option>
        {MONTH_NAMES.map((name, index) => (
          <option key={index + 1} value={index + 1}>
            {name}
          </option>
        ))}
      </select>

      <select
        value={year ?? ""}
        onChange={(e) =>
          onYearChange(e.target.value ? Number(e.target.value) : undefined)
        }
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Pilih Tahun</option>
        {yearOptions.map((yearValue) => (
          <option key={yearValue} value={yearValue}>
            {yearValue}
          </option>
        ))}
      </select>
    </div>
  );
}
