import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { AttendanceRecap } from "@/types/attendance";

export const exportAttendanceRecapPdf = (
  recaps: AttendanceRecap[],
  month: number,
  year: number,
  dojoName?: string,
) => {
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("REKAP KEHADIRAN KARATEKA", 14, 15);

  doc.setFontSize(11);
  doc.text(`Dojo : ${dojoName ?? "-"}`, 14, 25);

  doc.text(
    `Periode : ${new Date(year, month - 1).toLocaleString("id-ID", {
      month: "long",
      year: "numeric",
    })}`,
    14,
    32,
  );

  autoTable(doc, {
    theme: "grid",
    startY: 40,
    head: [
      [
        "No",
        "Nama",
        "Hadir",
        "Sakit",
        "Izin",
        "Alpha",
        "Total\nLatihan",
        "Presentase\nKehadiran(%)",
      ],
    ],
    body: recaps.map((item, index) => [
      index + 1,
      item.name,
      item.present,
      item.sick,
      item.permission,
      item.absent,
      item.totalAttendance,
      `${item.attendanceRate}%`,
    ]),
    headStyles: {
      fillColor: [255, 255, 255], // putih
      textColor: [0, 0, 0], // hitam
      lineColor: [0, 0, 0], // border hitam
      lineWidth: 0.2,
      fontStyle: "bold",
      halign: "center",
    },

    bodyStyles: {
      lineColor: [0, 0, 0],
      lineWidth: 0.2,
    },

    styles: {
      halign: "center",
      valign: "middle",
      lineColor: [0, 0, 0],
      lineWidth: 0.2,
    },

    columnStyles: {
      0: { cellWidth: 10 }, // No
      1: { cellWidth: 55, halign: "left" }, // Nama
      2: { cellWidth: 15 }, // Hadir
      3: { cellWidth: 15 }, // Sakit
      4: { cellWidth: 15 }, // Izin
      5: { cellWidth: 15 }, // Alpha
      6: { cellWidth: 22 }, // Total Latihan
      7: { cellWidth: 28 }, // Presentase Kehadiran
    },
  });

  doc.save(`rekap-kehadiran-${dojoName}-${month}-${year}.pdf`);
};
