"use client";

import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, hint, className = "", id, ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="space-y-2 w-full min-w-0">
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-lumi-fg"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={[
            "w-full min-w-0 h-11 sm:h-12 px-4 rounded-xl",
            "bg-lumi-elevated border border-lumi-border text-lumi-fg",
            "placeholder:text-lumi-subtle transition-all duration-200",
            "hover:border-lumi-border-hover",
            "focus:border-lumi-fg focus:ring-4 focus:ring-[var(--ring)] outline-none",
            className,
          ].join(" ")}
          {...props}
        />
        {hint && <p className="text-xs text-lumi-muted">{hint}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";