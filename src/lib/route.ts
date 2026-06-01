import type { Role } from "@/context/AuthContext";

export const getRoutePrefix = (role?: Role) => {
  switch (role) {
    case "admin-pusat":
      return "/pusat";

    case "admin-dojo":
      return "/dojo";

    default:
      return "/";
  }
};
