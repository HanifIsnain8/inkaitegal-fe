export const getRoleLabel = (role: string) => {
  switch (role) {
    case "COACH":
      return "Pelatih";

    case "MEMBER":
      return "Anggota";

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