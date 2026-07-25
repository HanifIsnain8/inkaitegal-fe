import XLSX from "xlsx-js-style";
import type { Exam } from "@/types/exam";

const parseKyuNumber = (beltEnum?: string): string => {
  if (!beltEnum) return "-";
  const match = beltEnum.match(/KYU_(\d+)/i);
  return match ? match[1] : "10";
};

const parseBeltToIndonesian = (beltEnum?: string): string => {
  if (!beltEnum) return "-";
  const upper = beltEnum.toUpperCase();

  if (upper === "WHITE") return "Putih";
  if (upper.startsWith("YELLOW")) return "Kuning";
  if (upper.startsWith("GREEN")) return "Hijau";
  if (upper.startsWith("BLUE")) return "Biru";
  if (upper.startsWith("BROWN")) return "Coklat";
  if (upper.startsWith("BLACK")) return "Hitam";

  return beltEnum;
};

export const exportExamResultExcel = (exam: Exam, participants: any[]) => {
  if (!exam || !participants || participants.length === 0) {
    return false;
  }

  const excelData = participants.map((p, index) => {
    const rawOldBelt = p.currentBelt || p.karateka?.belt;
    const rawNewBelt = p.targetBelt || rawOldBelt;

    const kyuLama = parseKyuNumber(rawOldBelt);
    const kyuBaru = p.targetKyu || parseKyuNumber(p.targetBelt);
    const sabukBaru = parseBeltToIndonesian(rawNewBelt);

    const birthPlace = p.karateka?.birthPlace || "-";
    const birthDate = p.karateka?.birthDate
      ? new Date(p.karateka.birthDate).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
      : "-";

    const ttl =
      p.karateka?.birthPlace || p.karateka?.birthDate
        ? `${birthPlace}, ${birthDate}`
        : "-";

    const examDateFormatted = exam.examDate
      ? new Date(exam.examDate).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "-";

    const rawDojoName = p.dojo?.dojoName || "";
    const cleanRanting = rawDojoName.replace(/dojo/gi, "").trim() || "-";

    return {
      "No.": index + 1,
      "Nama Lengkap": p.karateka?.name ? p.karateka.name.toUpperCase() : "-",
      "Tempat Tanggal Lahir": ttl,
      Ranting: cleanRanting,
      Cabang: p.dojo?.branch || "Kota Tegal",
      Provinsi: p.dojo?.province || "Jawa Tengah",
      "Kyu Lama": kyuLama,
      "Kyu Baru": kyuBaru,
      Sabuk: sabukBaru,
      "Lulus/Tidak Lulus":
        p.status === "PASSED"
          ? "Lulus"
          : p.status === "FAILED"
            ? "Tidak Lulus"
            : "Belum Dinilai",
      "Keterangan Kelulusan": examDateFormatted,
      "No Ijazah": p.certificateNo || "",
    };
  });

  // Buat worksheet
  const worksheet = XLSX.utils.json_to_sheet(excelData);

  // Lebar Kolom
  worksheet["!cols"] = [
    { wch: 6 }, // No.
    { wch: 30 }, // Nama Lengkap
    { wch: 25 }, // Tempat Tanggal Lahir
    { wch: 20 }, // Ranting
    { wch: 15 }, // Cabang
    { wch: 15 }, // Provinsi
    { wch: 10 }, // Kyu Lama
    { wch: 10 }, // Kyu Baru
    { wch: 12 }, // Sabuk
    { wch: 18 }, // Lulus/Tidak Lulus
    { wch: 20 }, // Keterangan Kelulusan
    { wch: 15 }, // No Ijazah
  ];

  // -------------------------------------------------------------
  // APPLY STYLING PADA HEADER (BARIS 1 / ROW 0)
  // -------------------------------------------------------------
  const headers = Object.keys(excelData[0]);
  headers.forEach((_, colIndex) => {
    const cellAddress = XLSX.utils.encode_cell({ r: 0, c: colIndex });
    if (worksheet[cellAddress]) {
      worksheet[cellAddress].s = {
        fill: { fgColor: { rgb: "FFFF00" } }, // Kuning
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
  });

  // -------------------------------------------------------------
  // DAFTAR KOLOM YANG INGIN RATA TENGAH (CENTER)
  // -------------------------------------------------------------
  const centerColumns = [
    "No.",
    "Ranting",
    "Cabang",
    "Provinsi",
    "Kyu Lama",
    "Kyu Baru",
    "Sabuk",
    "Lulus/Tidak Lulus",
    "Keterangan Kelulusan",
    "No Ijazah",
  ];

  // -------------------------------------------------------------
  // APPLY STYLING PADA ISI DATA
  // -------------------------------------------------------------
  excelData.forEach((_, rowIndex) => {
    headers.forEach((headerName, colIndex) => {
      const cellAddress = XLSX.utils.encode_cell({
        r: rowIndex + 1,
        c: colIndex,
      });

      if (worksheet[cellAddress]) {
        // Cek apakah kolom ini masuk daftar rata tengah
        const isCenter = centerColumns.includes(headerName);

        worksheet[cellAddress].s = {
          alignment: {
            horizontal: isCenter ? "center" : "left", // Center jika di list, sisa "left"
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
    });
  });

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Hasil Ujian");

  const fileName = `Rekap_Ujian_${exam.title.replace(/\s+/g, "_")}.xlsx`;
  XLSX.writeFile(workbook, fileName);

  return true;
};
