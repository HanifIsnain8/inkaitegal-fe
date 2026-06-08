export const getAttendanceStatus = (status: number) => {
  switch (status) {
    case 1:
      return {
        label: "Hadir",
        variant: "success" as const,
      };

    case 2:
      return {
        label: "Sakit",
        variant: "warning" as const,
      };

    case 3:
      return {
        label: "Izin",
        variant: "info" as const,
      };

    case 4:
      return {
        label: "Alpha",
        variant: "danger" as const,
      };

    default:
      return {
        label: "Belum Diabsen",
        variant: "default" as const,
      };
  }
};
