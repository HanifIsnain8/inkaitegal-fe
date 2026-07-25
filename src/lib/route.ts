import type { Role } from "@/types/user";

export const getRoutePrefix = (role?: Role) => {
  switch (role) {
    case "admin-pengcab":
      return "/pusat";

    case "admin-dojo":
      return "/dojo";

    default:
      return "/";
  }
};
