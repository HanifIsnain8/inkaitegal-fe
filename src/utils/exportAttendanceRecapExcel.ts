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
    ], // Column Headers (Baris index 4 / Row 5)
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

  // 4. Atur Lebar Kolom
  worksheet["!cols"] = [
    { wch: 6 }, // No
    { wch: 30 }, // Nama Karateka
    { wch: 10 }, // Hadir
    { wch: 10 }, // Sakit
    { wch: 10 }, // Izin
    { wch: 10 }, // Alpha
    { wch: 15 }, // Total Latihan
    { wch: 25 }, // Persentase Kehadiran
  ];

  // -------------------------------------------------------------
  // 5. STYLING JUDUL / METADATA ATAS (A1 - A3)
  // -------------------------------------------------------------
  if (worksheet["A1"]) {
    worksheet["A1"].s = {
      font: { bold: true, name: "Arial", sz: 12 },
    };
  }

  ["A2", "A3"].forEach((cellRef) => {
    if (worksheet[cellRef]) {
      worksheet[cellRef].s = {
        font: { bold: true, name: "Arial", sz: 10 },
        alignment: { horizontal: "left" },
      };
    }
  });

  // -------------------------------------------------------------
  // 6. STYLING HEADER TABEL (BARIS INDEX 4 / ROW 5)
  // -------------------------------------------------------------
  const headerRowIndex = 4;
  const totalColumns = excelRows[headerRowIndex].length;

  for (let colIndex = 0; colIndex < totalColumns; colIndex++) {
    const cellAddress = XLSX.utils.encode_cell({
      r: headerRowIndex,
      c: colIndex,
    });

    if (worksheet[cellAddress]) {
      worksheet[cellAddress].s = {
        fill: { fgColor: { rgb: "FFFF00" } }, // Warna Kuning Header
        font: { bold: true, color: { rgb: "000000" }, name: "Arial", sz: 10 },
        alignment: { horizontal: "center", vertical: "center", wrapText: true },
        border: {
          top: { style: "thin", color: { rgb: "000000" } },
          bottom: { style: "thin", color: { rgb: "000000" } },
          left: { style: "thin", color: { rgb: "000000" } },
          right: { style: "thin", color: { rgb: "000000" } },
        },
      };
    }
  }

  // -------------------------------------------------------------
  // 7. STYLING ISI DATA TABEL
  // -------------------------------------------------------------
  recaps.forEach((_, rowIndex) => {
    const dataRowIndex = headerRowIndex + 1 + rowIndex;

    for (let colIndex = 0; colIndex < totalColumns; colIndex++) {
      const cellAddress = XLSX.utils.encode_cell({
        r: dataRowIndex,
        c: colIndex,
      });

      if (worksheet[cellAddress]) {
        // Kolom index 1 adalah "Nama Karateka" -> Buat rata kiri (left)
        // Kolom lainnya (No, Hadir, Sakit, Izin, Alpha, Total, Persentase) -> Buat rata tengah (center)
        const isNama = colIndex === 1;

        worksheet[cellAddress].s = {
          font: { name: "Arial", sz: 10 },
          alignment: {
            horizontal: isNama ? "left" : "center",
            vertical: "center",
          },
          border: {
            top: { style: "thin", color: { rgb: "000000" } },
            bottom: { style: "thin", color: { rgb: "000000" } },
            left: { style: "thin", color: { rgb: "000000" } },
            right: { style: "thin", color: { rgb: "000000" } },
          },
        };
      }
    }
  });

  // -------------------------------------------------------------
  // 8. BUAT WORKBOOK & DOWNLOAD FILE
  // -------------------------------------------------------------
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Rekap Kehadiran");

  const cleanDojoName = (dojoName || "Dojo").replace(/\s+/g, "_");
  const fileName = `Rekap_Kehadiran_${cleanDojoName}_${monthName}_${year}.xlsx`;

  XLSX.writeFile(workbook, fileName);
};
