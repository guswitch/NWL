"use client";

import { cn } from "@/lib/utils";

export interface ToggleProps {
  label?: string;
  size?: "sm" | "default" | "lg";
  checked?: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

export function Toggle({
  className,
  label,
  size,
  checked,
  onChange,
  ...props
}: ToggleProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.checked);
  };

  const trackSize = {
    sm: "w-8 h-[18px]",
    default: "w-10 h-[22px]",
    lg: "w-12 h-[26px]",
  }[size || "default"];

  const knobSize = {
    sm: "w-3 h-3",
    default: "w-4 h-4",
    lg: "w-5 h-5",
  }[size || "default"];

  const translateX = {
    sm: checked ? "translate-x-[18px]" : "translate-x-0",
    default: checked ? "translate-x-[18px]" : "translate-x-0",
    lg: checked ? "translate-x-[22px]" : "translate-x-0",
  }[size || "default"];

  return (
    <label className={cn("inline-flex items-center gap-3 cursor-pointer", className)}>
      <div className="relative">
        <input
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={handleChange}
          {...props}
        />
        <div
          className={cn(
            "rounded-full transition-colors p-[3px]",
            trackSize,
            checked ? "bg-accent-green" : "bg-border-primary"
          )}
        >
          <div
            className={cn(
              "rounded-full transition-transform",
              knobSize,
              translateX
            )}
            style={{
              backgroundColor: checked ? "#0A0A0A" : "#6B7280",
            }}
          />
        </div>
      </div>
      {label && (
        <span
          className={cn(
            "font-mono text-xs",
            checked ? "text-accent-green" : "text-text-secondary"
          )}
        >
          {label}
        </span>
      )}
    </label>
  );
}