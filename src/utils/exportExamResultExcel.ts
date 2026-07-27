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

const parseSemesterToText = (semesterEnum?: string): string => {
  if (!semesterEnum) return "-";
  const upper = semesterEnum.toUpperCase();

  if (upper === "SEMESTER_ONE" || upper === "ONE" || upper === "1") {
    return "1 (satu)";
  }
  if (upper === "SEMESTER_TWO" || upper === "TWO" || upper === "2") {
    return "2 (dua)";
  }

  return semesterEnum;
};

// Helper untuk mendapatkan kode warna Hex berdasarkan sabuk lama
const getBeltColorHex = (beltEnum?: string): string | null => {
  if (!beltEnum) return null;
  const upper = beltEnum.toUpperCase();

  if (upper.startsWith("YELLOW")) return "FFFF00"; // Kuning
  if (upper.startsWith("GREEN")) return "00B050"; // Hijau
  if (upper.startsWith("BLUE")) return "0070C0"; // Biru
  if (upper.startsWith("BROWN")) return "833C0C"; // Coklat
  if (upper.startsWith("BLACK")) return "000000"; // Hitam (teks otomatis disesuaikan jadi putih jika perlu)

  return null; // Putih / default (tidak diberikan fill)
};

export const exportExamResultExcel = (exam: Exam, participants: any[]) => {
  if (!exam || !participants || participants.length === 0) {
    return false;
  }

  const examYear =
    exam.year || new Date(exam.examDate || Date.now()).getFullYear();
  const examSemester = parseSemesterToText(exam.semester);

  // Format Tanggal Ujian
  const examDateFormatted = exam.examDate
    ? new Date(exam.examDate).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "-";

  // -------------------------------------------------------------
  // 1. HEADER KETERANGAN ATAS
  // -------------------------------------------------------------
  const headerInfo = [
    [],
    [],
    [`Tahun : ${examYear}`],
    [`Semester: ${examSemester}`],
    ["HASIL UJIAN KENAIKAN TINGKAT KYU"],
    [], // Row 5 (Kosong)
  ];

  // -------------------------------------------------------------
  // 2. MAPPING DATA PESERTA
  // -------------------------------------------------------------
  const tableData = participants.map((p, index) => {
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
      _rawOldBelt: rawOldBelt, // Properti internal untuk deteksi warna sabuk lama
    };
  });

  // Salin data untuk Excel tanpa properti internal `_rawOldBelt`
  const excelData = tableData.map(({ _rawOldBelt, ...rest }) => rest);

  // -------------------------------------------------------------
  // 3. INSIALISASI WORKSHEET
  // -------------------------------------------------------------
  const worksheet = XLSX.utils.aoa_to_sheet(headerInfo);

  // Menambahkan tabel data dimulai dari sel A6
  XLSX.utils.sheet_add_json(worksheet, excelData, {
    origin: "A6",
  });

  // -------------------------------------------------------------
  // 4. LEBAR KOLOM
  // -------------------------------------------------------------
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
  // 5. STYLING HEADER KETERANGAN ATAS (A1 - B4)
  // -------------------------------------------------------------
  if (worksheet["A1"]) {
    worksheet["A1"].s = {
      font: { bold: true, name: "Arial", sz: 12 },
    };
  }

  ["A2", "A3", "A4", "A5"].forEach((cellRef) => {
    if (worksheet[cellRef]) {
      worksheet[cellRef].s = {
        font: { bold: true, name: "Arial", sz: 10 },
        alignment: { horizontal: "left" },
      };
    }
  });

  // -------------------------------------------------------------
  // 6. STYLING HEADER TABEL (BARIS A6 / ROW INDEX 5)
  // -------------------------------------------------------------
  const headers = Object.keys(excelData[0]);
  const tableHeaderRowIndex = 5;

  headers.forEach((_, colIndex) => {
    const cellAddress = XLSX.utils.encode_cell({
      r: tableHeaderRowIndex,
      c: colIndex,
    });
    if (worksheet[cellAddress]) {
      worksheet[cellAddress].s = {
        fill: { fgColor: { rgb: "FFFF00" } }, // Kuning Header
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
  // 7. STYLING ISI DATA TABEL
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
  ];

  tableData.forEach((item, rowIndex) => {
    headers.forEach((headerName, colIndex) => {
      const dataRowIndex = tableHeaderRowIndex + 1 + rowIndex;
      const cellAddress = XLSX.utils.encode_cell({
        r: dataRowIndex,
        c: colIndex,
      });

      if (worksheet[cellAddress]) {
        const isCenter = centerColumns.includes(headerName);

        // Pengaturan style standar
        const cellStyle: any = {
          alignment: {
            horizontal: isCenter ? "center" : "left",
            vertical: "center",
          },
          border: {
            top: { style: "thin", color: { rgb: "000000" } },
            bottom: { style: "thin", color: { rgb: "000000" } },
            left: { style: "thin", color: { rgb: "000000" } },
            right: { style: "thin", color: { rgb: "000000" } },
          },
        };

        // Khusus kolom "Nama Lengkap", tambahkan background warna berdasarkan sabuk lama
        if (headerName === "Nama Lengkap") {
          const beltColorHex = getBeltColorHex(item._rawOldBelt);
          if (beltColorHex) {
            cellStyle.fill = { fgColor: { rgb: beltColorHex } };
            // Jika sabuknya Hitam, ubah teks menjadi warna putih agar terbaca
            if (beltColorHex === "000000") {
              cellStyle.font = { color: { rgb: "FFFFFF" } };
            }
          }
        }

        worksheet[cellAddress].s = cellStyle;
      }
    });
  });

  // -------------------------------------------------------------
  // 8. DOWNLOAD EXCEL FILE
  // -------------------------------------------------------------
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Hasil Ujian");

  const fileName = `Rekap_Ujian_${exam.title.replace(/\s+/g, "_")}.xlsx`;
  XLSX.writeFile(workbook, fileName);

  return true;
};
