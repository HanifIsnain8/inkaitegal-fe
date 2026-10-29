export const getLevelLabel = (level: string) => {
  switch (level) {
    case "DISTRICT":
      return "Kecamatan";

    case "CITY":
      return "Kota";

    case "PROVINCE":
      return "Provinsi";

    case "NATIONAL":
      return "Nasional";

    case "INTERNATIONAL":
      return "Internasional";

    default:
      return level;
  }
};

export const getCategoryLabel = (category: string) => {
  switch (category) {
    case "KATA":
      return "Kata";

    case "KUMITE":
      return "Kumite";

    default:
      return category;
  }
};

export const getAchievementLabel = (achievement: string) => {
  switch (achievement) {
    case "WINNER":
      return "Juara 1";

    case "RUNNER_UP":
      return "Juara 2";

    case "THIRD_PLACE":
      return "Juara 3";

    default:
      return "-";
  }
};

import type { CompetitionStatus } from "@/types/competition";

export const getCompetitionStatusLabel = (status: CompetitionStatus) => {
  switch (status) {
    case "APPROVED":
      return { label: "Disetujui", variant: "success" as const };
    case "REJECTED":
      return { label: "Ditolak", variant: "danger" as const };
    case "PENDING":
    default:
      return { label: "Pending", variant: "warning" as const };
  }
};
