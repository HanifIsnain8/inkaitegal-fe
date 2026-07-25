import XLSX from "xlsx-js-style";
import type { AttendanceRecap } from "@/types/attendance";

export const exportAttendanceRecapExcel = (
  recaps: AttendanceRecap[],
  month: number,
  year: number,
  dojoName?: string,
) => {
  // Format nama bulan untuk judul & file
  const monthName = new Date(year, month - 1).toLocaleString("id-ID", {
    month: "long",
  });

  // 1. Susun Data Header & Metadata Informasi
  const excelRows: any[] = [
    ["REKAP KEHADIRAN KARATEKA"],
    [`Dojo : ${dojoName ?? "-"}`],
    [`Periode : ${monthName} ${year}`],
    [], // Baris kosong sebagai jarak
    [
      "No",
      "Nama Karateka",
      "Hadir",
      "Sakit",
      "Izin",
      "Alpha",
      "Total Latihan",
      "Persentase Kehadiran (%)",
    ], // Column Headers
  ];

  // 2. Isi Data Rekap
  recaps.forEach((item, index) => {
    excelRows.push([
      index + 1,
      item.name,
      item.present,
      item.sick,
      item.permission,
      item.absent,
      item.totalAttendance,
      `${item.attendanceRate}%`,
    ]);
  });

  // 3. Buat Sheet dari Array Data
  const worksheet = XLSX.utils.aoa_to_sheet(excelRows);

  // 4. Atur Lebar Kolom agar tidak terpotong
  worksheet["!cols"] = [
    { wch: 6 },  // No
    { wch: 30 }, // Nama
    { wch: 10 }, // Hadir
    { wch: 10 }, // Sakit
    { wch: 10 }, // Izin
    { wch: 10 }, // Alpha
    { wch: 15 }, // Total Latihan
    { wch: 25 }, // Persentase Kehadiran
  ];

  // 5. Buat Workbook dan Download File
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Rekap Kehadiran");

  const cleanDojoName = (dojoName || "Dojo").replace(/\s+/g, "_");
  const fileName = `Rekap_Kehadiran_${cleanDojoName}_${monthName}_${year}.xlsx`;

  XLSX.writeFile(workbook, fileName);
};