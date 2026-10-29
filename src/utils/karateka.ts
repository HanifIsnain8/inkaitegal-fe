export const getRoleLabel = (role: string) => {
  switch (role) {
    case "COACH":
      return "Pelatih";

    case "MEMBER":
      return "Anggota";

    case "ADMIN_PENGCAB":
      return "Admin Pengcab";

    case "ADMIN_DOJO":
      return "Admin dojo";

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

export const getTodayStr = () => new Date().toISOString().split("T")[0];

export function parseAddress(address?: string) {
  const empty = { streetAddress: "", subDistrict: "", district: "", city: "" };
  if (!address) return empty;

  const parts = address.split(",").map((s) => s.trim());
  if (parts.length >= 4) {
    return {
      streetAddress: parts.slice(0, parts.length - 3).join(", "),
      subDistrict: parts[parts.length - 3].replace(/^Kel\.\s*/i, ""),
      district: parts[parts.length - 2].replace(/^Kec\.\s*/i, ""),
      city: parts[parts.length - 1],
    };
  }
  return { ...empty, streetAddress: address };
}

export function buildFullAddress(a: {
  streetAddress: string;
  subDistrict: string;
  district: string;
  city: string;
}) {
  return [
    a.streetAddress,
    a.subDistrict ? `Kel. ${a.subDistrict}` : "",
    a.district ? `Kec. ${a.district}` : "",
    a.city,
  ]
    .filter(Boolean)
    .join(", ");
}

export function isAtLeastYears(birthDate: string, minAge: number) {
  if (!birthDate) return false;
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age >= minAge;
}
