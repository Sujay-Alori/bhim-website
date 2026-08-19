import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export function Button({ variant = "primary", href, children, className = "", ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-8 py-3 text-sm font-medium tracking-wider uppercase transition-all duration-300 ease-in-out";
  
  const variants = {
    primary: "bg-[var(--color-brand-gold)] text-black hover:bg-[var(--color-brand-gold-hover)] hover:-translate-y-1 shadow-md hover:shadow-lg",
    secondary: "bg-transparent text-[var(--color-brand-gold)] border border-[var(--color-brand-gold)] hover:bg-[var(--color-brand-gold)] hover:text-black hover:-translate-y-1"
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
}
