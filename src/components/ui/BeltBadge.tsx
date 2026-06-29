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
  WHITE: {
    label: "Putih",
    className: "bg-gray-100 text-gray-700 border border-gray-300",
  },

  YELLOW_ONE: {
    label: "Kuning I",
    className: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  },

  YELLOW_TWO: {
    label: "Kuning II",
    className: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  },

  GREEN: {
    label: "Hijau",
    className: "bg-green-100 text-green-800 border border-green-300",
  },

  BLUE_ONE: {
    label: "Biru I",
    className: "bg-blue-100 text-blue-800 border border-blue-300",
  },

  BLUE_TWO: {
    label: "Biru II",
    className: "bg-blue-100 text-blue-800 border border-blue-300",
  },

  BROWN_ONE: {
    label: "Coklat I",
    className: "bg-amber-100 text-amber-800 border border-amber-300",
  },

  BROWN_TWO: {
    label: "Coklat II",
    className: "bg-amber-100 text-amber-800 border border-amber-300",
  },

  BROWN_THREE: {
    label: "Coklat III",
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
        "w-20 inline-flex items-center justify-center px-3 py-1 rounded-lg text-xs font-semibold",
        config.className,
      )}
    >
      {config.label}
    </span>
  );
}
