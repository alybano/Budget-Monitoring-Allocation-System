import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "success" | "danger";
}

export default function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={clsx(
        "px-4 py-2 rounded-lg font-medium transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
        {
          "bg-blue-600 hover:bg-blue-700 text-white": variant === "primary",
          "bg-gray-600 hover:bg-gray-700 text-white": variant === "secondary",
          "bg-green-600 hover:bg-green-700 text-white": variant === "success",
          "bg-red-600 hover:bg-red-700 text-white": variant === "danger",
        },
        className
      )}
    >
      {children}
    </button>
  );
}