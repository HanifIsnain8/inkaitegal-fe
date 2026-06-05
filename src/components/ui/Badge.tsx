import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "success" | "danger" | "warning" | "info" | "default";
}

export default function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "w-20 inline-flex items-center justify-center px-3 py-1 rounded-lg text-xs font-semibold",
        {
          "bg-green-100 text-green-700": variant === "success",

          "bg-red-100 text-red-700": variant === "danger",

          "bg-yellow-100 text-yellow-700": variant === "warning",

          "bg-blue-100 text-blue-700": variant === "info",

          "bg-gray-100 text-gray-700": variant === "default",
        },
      )}
    >
      {children}
    </span>
  );
}
