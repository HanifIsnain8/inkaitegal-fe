export const getRoleLabel = (role: string) => {
  switch (role) {
    case "INSTRUCTOR":
      return "Pelatih";

    case "STUDENT":
      return "Murid";

    default:
      return role;
  }
};

export const getStatusLabel = (status: string) => {
  switch (status) {
    case "ACTIVE":
      return "Aktif";

    case "INACTIVE":
      return "Nonaktif";

    default:
      return status;
  }
};