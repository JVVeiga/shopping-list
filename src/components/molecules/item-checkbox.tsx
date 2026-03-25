"use client";

import { cn } from "@/lib/utils";

interface ItemCheckboxProps {
  checked: boolean;
  onToggle: () => void;
  label: string;
  className?: string;
}

export function ItemCheckbox({ checked, onToggle, label, className }: ItemCheckboxProps) {
  return (
    <button
      onClick={onToggle}
      className={cn("flex items-center gap-3 text-left w-full", className)}
    >
      <div
        className={cn(
          "flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors",
          checked
            ? "border-primary bg-primary text-primary-foreground"
            : "border-input"
        )}
      >
        {checked && (
          <svg
            className="h-3 w-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
      <span className={cn("text-sm", checked && "line-through text-muted-foreground")}>
        {label}
      </span>
    </button>
  );
}
