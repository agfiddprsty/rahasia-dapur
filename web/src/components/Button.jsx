import React from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className,
  disabled,
}) => {
  const baseStyles =
    "px-4 py-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    primary:
      "bg-gradient-to-r from-[var(--color-primary)] to-[#FF7F50] text-white hover:opacity-90 shadow-md focus:ring-orange-400",
    secondary:
      "bg-white text-[var(--color-primary)] border border-[var(--color-primary)] hover:bg-orange-50 focus:ring-orange-200",
    outline:
      "bg-transparent text-gray-600 border border-gray-300 hover:bg-gray-50 focus:ring-gray-200",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={twMerge(
        baseStyles,
        variants[variant],
        className,
        disabled && "opacity-50 cursor-not-allowed",
      )}
    >
      {children}
    </button>
  );
};

export default Button;
