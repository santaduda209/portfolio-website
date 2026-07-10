import { ReactNode } from "react";
import { Link } from "react-router";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "accent";
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

export function Button({
  children,
  variant = "primary",
  to,
  href,
  onClick,
  type = "button",
  className = "",
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-8 py-3 rounded-2xl font-medium transition-all duration-200 text-base";

  const variantStyles = {
    primary: "bg-[#1A2B4A] text-[#F8F6F3] hover:bg-[#2D2D2D] hover:shadow-md",
    secondary: "bg-[#D4C4B0] text-[#1A2B4A] hover:bg-[#B87333] hover:text-[#F8F6F3] hover:shadow-md",
    accent: "border-2 border-[#1A2B4A] text-[#1A2B4A] bg-transparent hover:bg-[#1A2B4A] hover:text-[#F8F6F3]",
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedClassName} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClassName}>
      {children}
    </button>
  );
}
