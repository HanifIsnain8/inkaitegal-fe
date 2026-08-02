interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string; // Untuk custom styling tambahan (misal warna)
}

export default function LoadingSpinner({
  size = "md",
  className = "",
}: LoadingSpinnerProps) {
  // Map ukuran ke class Tailwind
  const sizeClasses = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-4",
    lg: "h-12 w-12 border-4",
    xl: "h-16 w-16 border-[6px]", // Untuk spinner sangat besar
  };

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* 
        Tailwind Magic: 
        1. border-t-transparent (atau border-t-currentColor) bikin gap di atas.
        2. animate-spin bikin spinner berputar.
      */}
      <div
        className={`
          animate-spin 
          rounded-full 
          border-gray-200 
          border-t-blue-600 
          ${sizeClasses[size]}
        `}
        role="status"
        aria-label="loading"
      />
      {/* Keterangan Text opsional (biasanya untuk size lg ke atas) */}
      {size !== "sm" && size !== "md" && (
        <span className="mt-4 text-sm text-gray-500 font-medium">
          Memuat...
        </span>
      )}
    </div>
  );
}
