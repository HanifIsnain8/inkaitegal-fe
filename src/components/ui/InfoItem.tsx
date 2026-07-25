import React from "react";

interface Props {
  label: string;
  value: React.ReactNode;
}

export default function InfoItem({ label, value }: Props) {
  const displayValue =
    value === "" || value === null || value === undefined ? "-" : value;

  return (
    <div>
      <p className="text-xs text-gray-500 mb-1 tracking-wide uppercase font-medium">
        {label}
      </p>

      <div className="font-semibold text-gray-900 text-sm break-words">
        {displayValue}
      </div>
    </div>
  );
}
