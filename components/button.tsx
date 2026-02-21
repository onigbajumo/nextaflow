import React from "react";
import { MdArrowRightAlt } from "react-icons/md";

type ButtonVariant = "primary" | "outline";

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  isLoading?: boolean;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  onClick,
  className = "",
  type = "button",
  isLoading = false,
  disabled = false,
}) => {
  const isDisabled = disabled || isLoading;

  const baseStyle =
    "px-4 py-2 rounded-md font-[400] text-md transition-all duration-300 flex items-center justify-center gap-2";

  const variants: Record<ButtonVariant, string> = {
    primary: "bg-[var(--primary)] text-gray-900 hover:opacity-90 shadow-lg",
    outline:
      "border border-[#6366f1] text-[#6366f1] hover:bg-[#494b9f] hover:text-white",
  };
  const stateStyle = isDisabled
    ? "cursor-not-allowed opacity-60"
    : "cursor-pointer";


  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`${baseStyle} ${variants[variant]} ${stateStyle} ${className}`}
    >
      {isLoading ? "Loading..." : children}
      {!isLoading && <MdArrowRightAlt size={20} />}
    </button>
  );
};

export default Button;
