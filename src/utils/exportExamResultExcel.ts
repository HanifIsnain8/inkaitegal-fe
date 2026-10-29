import ExcelJS from "exceljs";
import type { Exam } from "@/types/exam";

const parseKyuNumber = (beltEnum?: string): string => {
  if (!beltEnum) return "-";
  const match = beltEnum.match(/KYU_(\d+)/i);
  return match ? match[1] : "10";
};

const parseBeltToIndonesian = (beltEnum?: string): string => {
  if (!beltEnum) return "-";
  const upper = beltEnum.toUpperCase();

  if (upper.startsWith("WHITE")) return "Putih";
  if (upper.startsWith("YELLOW")) return "Kuning";
  if (upper.startsWith("GREEN")) return "Hijau";
  if (upper.startsWith("BLUE")) return "Biru";
  if (upper.startsWith("BROWN")) return "Coklat";
  if (upper.startsWith("BLACK")) return "Hitam";

  return beltEnum;
};

const getBeltColorHex = (beltEnum?: string): string | null => {
  if (!beltEnum) return null;
  const upper = beltEnum.toUpperCase();

  if (upper.startsWith("YELLOW")) return "FFFF00";
  if (upper.startsWith("GREEN")) return "00B050";
  if (upper.startsWith("BLUE")) return "0070C0";
  if (upper.startsWith("BROWN")) return "833C0C";
  if (upper.startsWith("BLACK")) return "000000";

  return null;
};

export const exportExamResultExcel = async (
  exam: Exam,
  participants: any[],
) => {
  if (!exam || !participants || participants.length === 0) {
    return false;
  }

  try {
    const response = await fetch("/templates/template.xlsx");
    const arrayBuffer = await response.arrayBuffer();

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.load(arrayBuffer);

    const worksheet = workbook.worksheets[0];

    // FIX: Netralkan shared formula di seluruh sheet bawaan template
    // agar pergeseran baris (spliceRows) tidak merusak referensi rumus ExcelJS
    worksheet.eachRow({ includeEmpty: true }, (row) => {
      row.eachCell({ includeEmpty: true }, (cell) => {
        if (
          cell.type === ExcelJS.ValueType.Formula &&
          (cell.model as any)?.sharedFormula
        ) {
          const formulaStr =
            typeof cell.value === "object"
              ? (cell.value as any).formula
              : cell.value;
          cell.value = formulaStr ? { formula: formulaStr } : null;
        }
      });
    });

    const examDateFormatted = exam.examDate
      ? new Date(exam.examDate).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "-";

    const startRow = 9;
    const totalParticipants = participants.length;

    // 1. SISIPKAN BARIS BARU AGAR SECTION TTD TERDORONG KE BAWAH SECARA OTOMATIS
    if (totalParticipants > 1) {
      worksheet.spliceRows(
        startRow + 1,
        0,
        ...Array(totalParticipants - 1).fill([]),
      );
    }

    // 2. ISI DATA PARTICIPANT
    participants.forEach((p, index) => {
      const currentRowNum = startRow + index;
      const row = worksheet.getRow(currentRowNum);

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

      const statusText =
        p.status === "PASSED"
          ? "Lulus"
          : p.status === "FAILED"
            ? "Tidak Lulus"
            : "Belum Dinilai";

      const rowValues = [
        index + 1, // Col 2 (B): No.
        p.karateka?.name ? p.karateka.name.toUpperCase() : "-", // Col 3 (C): Nama Lengkap
        ttl, // Col 4 (D): Tempat Tanggal Lahir
        cleanRanting, // Col 5 (E): Ranting
        p.dojo?.branch || "Kota Tegal", // Col 6 (F): Cabang
        p.dojo?.province || "Jawa Tengah", // Col 7 (G): Provinsi
        kyuLama, // Col 8 (H): Kyu Lama
        kyuBaru, // Col 9 (I): Kyu Baru
        sabukBaru, // Col 10 (J): Sabuk
        statusText, // Col 11 (K): Lulus/Tidak Lulus
        examDateFormatted, // Col 12 (L): Keterangan Kelulusan
        p.certificateNo || "", // Col 13 (M): No Ijazah
      ];

      rowValues.forEach((val, cIdx) => {
        const colNum = 2 + cIdx;
        const cell = row.getCell(colNum);

        cell.value = val;

        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };

        const isCenter = [0, 3, 4, 5, 6, 7, 8, 9, 10].includes(cIdx);
        cell.alignment = {
          vertical: "middle",
          horizontal: isCenter ? "center" : "left",
        };

        if (colNum === 3) {
          const beltHex = getBeltColorHex(rawOldBelt);
          if (beltHex) {
            cell.fill = {
              type: "pattern",
              pattern: "solid",
              fgColor: { argb: `FF${beltHex}` },
            };

            if (beltHex === "000000") {
              cell.font = { color: { argb: "FFFFFFFF" }, bold: true };
            } else {
              cell.font = { color: { argb: "FF000000" }, bold: false };
            }
          } else {
            cell.fill = { type: "pattern", pattern: "none" };
            cell.font = { color: { argb: "FF000000" }, bold: false };
          }
        } else {
          cell.fill = { type: "pattern", pattern: "none" };
          cell.font = { color: { argb: "FF000000" }, bold: false };
        }
      });

      row.commit();
    });

    // 3. TENTUKAN POSISI TANGGAL TTD SECARA DINAMIS
    const signatureDateRow = startRow + totalParticipants + 1;
    const dateCell = worksheet.getRow(signatureDateRow).getCell(11); // Kolom K (11)
    if (dateCell) {
      dateCell.value = `Tegal, ${examDateFormatted}`;
      dateCell.alignment = { vertical: "middle", horizontal: "center" };
    }

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const fileName = `Rekap_Ujian_${exam.title ? exam.title.replace(/\s+/g, "_") : "INKAI"}.xlsx`;

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.click();
    window.URL.revokeObjectURL(url);

    return true;
  } catch (error) {
    console.error("Gagal mengeksport template Excel:", error);
    return false;
  }
};
