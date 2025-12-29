import type { ReactElement } from "react";

type ButtonTheme = "aqua" | "petone" | "fishta" | "hogs";
type ButtonSize = "small" | "medium" | "large";

interface ButtonProps {
  theme?: ButtonTheme;
  size?: ButtonSize;
  label?: string;
  startIcon?: ReactElement;
  endIcon?: ReactElement;
  disabled?: boolean;
  onClick?: () => void;
  type?: "submit" | "reset" | "button";
}

const themeClasses: Record<ButtonTheme, string> = {
  aqua: "bg-blue-400 hover:bg-blue-500",
  petone: "bg-yellow-500 hover:bg-yellow-600",
  fishta: "bg-orange-400 hover:bg-orange-500",
  hogs: "bg-green-600 hover:bg-green-700",
};

const sizeClasses: Record<ButtonSize, string> = {
  small: "px-4 py-1.5 text-sm gap-1.5",
  medium: "px-6 py-2 text-base gap-2",
  large: "px-8 py-3 text-lg gap-2.5",
};

export default function Button({
  theme = "aqua",
  size = "medium",
  label,
  startIcon,
  endIcon,
  disabled = false,
  onClick,
  type = "button",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        flex items-center rounded-lg
        font-semibold text-white
        ${themeClasses[theme]}
        ${sizeClasses[size]}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        transition duration-300
        max-w-75
        justify-center
      `}
      aria-label={label}
    >
      {startIcon && <span className="flex items-center">{startIcon}</span>}
      {label && <span className="">{label}</span>}
      {endIcon && <span className="flex items-center">{endIcon}</span>}
    </button>
  );
}
