interface Props {
  value: number;
  onChange: (status: number) => void;
}

const statuses = [
  {
    value: 1,
    label: "H",
    className: "bg-green-500 text-white border-green-500",
  },
  {
    value: 2,
    label: "S",
    className: "bg-yellow-500 text-white border-yellow-500",
  },
  {
    value: 3,
    label: "I",
    className: "bg-blue-500 text-white border-blue-500",
  },
  {
    value: 4,
    label: "A",
    className: "bg-red-500 text-white border-red-500",
  },
];

export default function AttendanceStatusSelector({
  value,
  onChange,
}: Props) {
  return (
    <div className="flex items-center justify-center gap-2">
      {statuses.map((status) => (
        <button
          key={status.value}
          type="button"
          onClick={() => onChange(status.value)}
          className={`w-8 h-8 rounded-full border text-xs font-bold transition
            ${
              value === status.value
                ? status.className
                : "bg-white text-gray-500 border-gray-300"
            }`}
        >
          {status.label}
        </button>
      ))}
    </div>
  );
}