"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-lumi-accent text-lumi-accent-fg hover:opacity-90 shadow-sm",
  secondary:
    "bg-lumi-elevated text-lumi-fg border border-lumi-border hover:border-lumi-border-hover hover:bg-lumi-surface",
  ghost:
    "bg-transparent text-lumi-muted hover:text-lumi-fg hover:bg-lumi-surface",
};

const sizes: Record<"sm" | "md" | "lg", string> = {
  sm: "h-9 px-4 text-xs sm:text-sm",
  md: "h-11 px-5 sm:px-6 text-sm",
  lg: "h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth,
      className = "",
      disabled,
      children,
      ...props
    },
    ref
  ) => (
    <button
      ref={ref}
      disabled={disabled}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight",
        "transition-all duration-200 active:scale-[0.98]",
        "disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lumi-muted focus-visible:ring-offset-2 focus-visible:ring-offset-lumi-bg",
        variants[variant],
        sizes[size],
        fullWidth ? "w-full" : "",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </button>
  )
);

Button.displayName = "Button";