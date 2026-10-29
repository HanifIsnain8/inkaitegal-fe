import type { Role } from "@/types/user";

export const getRoutePrefix = (role?: Role) => {
  switch (role) {
    case "ADMIN_PENGCAB":
      return "/pusat";

    case "ADMIN_DOJO":
      return "/dojo";

    case "COACH":
      return "/pelatih";

    case "MEMBER":
      return "/anggota";

    default:
      return "/";
  }
};
