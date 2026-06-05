import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "success" | "edit" | "danger" | "outline";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    const variants = {
      primary: "bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white shadow-sm shadow-blue-100 dark:shadow-none focus:ring-blue-500",
      secondary: "bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-900 focus:ring-gray-400",
      success: "bg-green-600 hover:bg-green-700 active:bg-green-800 text-white shadow-sm shadow-green-100 dark:shadow-none focus:ring-green-500",
      edit: "bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white shadow-sm shadow-amber-100 dark:shadow-none focus:ring-amber-500",
      danger: "bg-red-600 hover:bg-red-700 active:bg-red-800 text-white shadow-sm shadow-red-100 dark:shadow-none focus:ring-red-500",
      outline: "border border-gray-300 bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-700 shadow-sm focus:ring-gray-400",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-xs font-semibold rounded-md gap-1.5",
      md: "px-4 py-2 text-sm font-medium rounded-lg gap-2",
      lg: "px-5 py-2.5 text-base font-medium rounded-xl gap-2.5",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all duration-200",
          "focus:outline-none focus:ring-2 focus:ring-offset-2",
          "active:scale-[0.98]",
          "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none disabled:scale-100",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin h-4 w-4 text-current shrink-0"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}

        <span
          className={cn(
            "transition-opacity duration-200",
            isLoading && "opacity-70 animate-pulse",
          )}
        >
          {children}
        </span>
      </button>
    );
  },
);

Button.displayName = "Button";
