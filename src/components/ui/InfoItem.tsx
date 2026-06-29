interface Props {
  label: string;
  value: React.ReactNode;
}

export default function InfoItem({ label, value }: Props) {
  return (
    <div>
      <p className="text-sm text-gray-500 mb-1">{label}</p>

      <div className="font-semibold text-gray-900">{value}</div>
    </div>
  );
}
