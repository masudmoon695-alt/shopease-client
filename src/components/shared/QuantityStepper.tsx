"use client";

import { Minus, Plus } from "lucide-react";

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
}

export function QuantityStepper({ value, onChange, min = 1, max, disabled }: QuantityStepperProps) {
  const clamp = (next: number) => Math.max(min, max ? Math.min(max, next) : next);
  return (
    <div className="inline-flex items-center rounded-xl border border-border bg-surface">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={disabled}
        onClick={() => onChange(clamp(value - 1))}
        className="flex size-11 items-center justify-center rounded-l-xl transition-colors hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Minus className="size-4" />
      </button>
      <span aria-live="polite" className="w-12 text-center font-display font-bold">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={disabled}
        onClick={() => onChange(clamp(value + 1))}
        className="flex size-11 items-center justify-center rounded-r-xl transition-colors hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
