interface GenderBadgeProps {
  gender: "MALE" | "FEMALE";
}

export default function GenderBadge({
  gender,
}: GenderBadgeProps) {
  return (
    <span
      className={`w-20 inline-flex items-center justify-center px-3 py-1 rounded-lg text-xs font-semibold ${
        gender === "MALE"
          ? "bg-sky-100 text-sky-700"
          : "bg-pink-100 text-pink-700"
      }`}
    >
      {gender === "MALE"
        ? "Laki-laki"
        : "Perempuan"}
    </span>
  );
}