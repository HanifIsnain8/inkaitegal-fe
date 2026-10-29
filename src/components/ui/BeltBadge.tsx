import { cn } from "@/lib/utils";

interface BeltBadgeProps {
  belt: string;
}

const beltConfig: Record<
  string,
  {
    label: string;
    className: string;
  }
> = {
  WHITE_KYU_10: {
    label: "Putih Kyu 10",
    className: "bg-gray-100 text-gray-700 border border-gray-300",
  },
  WHITE_KYU_9: {
    label: "Putih Kyu 9",
    className: "bg-gray-100 text-gray-700 border border-gray-300",
  },

  YELLOW_KYU_8: {
    label: "Kuning Kyu 8",
    className: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  },

  YELLOW_KYU_7: {
    label: "Kuning Kyu 7",
    className: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  },

  GREEN_KYU_6: {
    label: "Hijau Kyu 6",
    className: "bg-green-100 text-green-800 border border-green-300",
  },

  BLUE_KYU_5: {
    label: "Biru Kyu 5",
    className: "bg-blue-100 text-blue-800 border border-blue-300",
  },

  BLUE_KYU_4: {
    label: "Biru Kyu 4",
    className: "bg-blue-100 text-blue-800 border border-blue-300",
  },

  BROWN_KYU_3: {
    label: "Coklat Kyu 3",
    className: "bg-amber-100 text-amber-800 border border-amber-300",
  },

  BROWN_KYU_2: {
    label: "Coklat Kyu 2",
    className: "bg-amber-100 text-amber-800 border border-amber-300",
  },

  BROWN_KYU_1: {
    label: "Coklat Kyu 1",
    className: "bg-amber-100 text-amber-800 border border-amber-300",
  },

  BLACK_ONE: {
    label: "DAN I",
    className: "bg-gray-900 text-white border border-gray-900",
  },

  BLACK_TWO: {
    label: "DAN II",
    className: "bg-gray-900 text-white border border-gray-900",
  },

  BLACK_THREE: {
    label: "DAN III",
    className: "bg-gray-900 text-white border border-gray-900",
  },

  BLACK_FOUR: {
    label: "DAN IV",
    className: "bg-gray-900 text-white border border-gray-900",
  },

  BLACK_FIVE: {
    label: "DAN V",
    className: "bg-gray-900 text-white border border-gray-900",
  },

  BLACK_SIX: {
    label: "DAN VI",
    className: "bg-gray-900 text-white border border-gray-900",
  },

  BLACK_SEVEN: {
    label: "DAN VII",
    className: "bg-gray-900 text-white border border-gray-900",
  },

  BLACK_EIGHT: {
    label: "DAN VIII",
    className: "bg-gray-900 text-white border border-gray-900",
  },

  BLACK_NINE: {
    label: "DAN IX",
    className: "bg-gray-900 text-white border border-gray-900",
  },

  BLACK_TEN: {
    label: "DAN X",
    className: "bg-gray-900 text-white border border-gray-900",
  },
};

export default function BeltBadge({ belt }: BeltBadgeProps) {
  const config = beltConfig[belt] || {
    label: belt,
    className: "bg-gray-100 text-gray-700 border border-gray-300",
  };

  return (
    <span
      className={cn(
        "w-25 inline-flex items-center justify-center px-3 py-1 rounded-lg text-xs font-semibold",
        config.className,
      )}
    >
      {config.label}
    </span>
  );
}
