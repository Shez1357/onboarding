"use client";

import { SelectHTMLAttributes, forwardRef } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: string[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, className = "", id, ...props }, ref) => {
    const selectId = id ?? label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="space-y-2 w-full min-w-0">
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-lumi-fg"
        >
          {label}
        </label>
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={[
              "w-full min-w-0 h-11 sm:h-12 px-4 pr-10 rounded-xl appearance-none",
              "bg-lumi-elevated border border-lumi-border text-lumi-fg cursor-pointer",
              "transition-all duration-200 outline-none",
              "hover:border-lumi-border-hover",
              "focus:border-lumi-fg focus:ring-4 focus:ring-[var(--ring)]",
              className,
            ].join(" ")}
            {...props}
          >
            <option value="" disabled>
              Select industry
            </option>
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <svg
            className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-lumi-muted pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    );
  }
);

Select.displayName = "Select";