"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface RadioGroupProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

export const RadioGroup = React.forwardRef<HTMLFieldSetElement, RadioGroupProps>(
  function RadioGroup({ className, value, onValueChange, children, ...props }, ref) {
    return (
      <fieldset
        ref={ref}
        className={cn("space-y-2", className)}
        {...props}
      >
        {React.Children.map(children, (child) => {
          if (React.isValidElement<RadioGroupItemProps>(child)) {
            return React.cloneElement(child, {
              checked: child.props.value === value,
              onChange: () => child.props.value && onValueChange?.(child.props.value),
            });
          }
          return child;
        })}
      </fieldset>
    );
  },
);

RadioGroup.displayName = "RadioGroup";

export interface RadioGroupItemProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  value: string;
}

export const RadioGroupItem = React.forwardRef<HTMLInputElement, RadioGroupItemProps>(
  function RadioGroupItem({ className, value, ...props }, ref) {
    return (
      <input
        ref={ref}
        type="radio"
        value={value}
        className={cn(
          "appearance-none size-4 border-border bg-surface text-primary shadow-sm focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );
  },
);

RadioGroupItem.displayName = "RadioGroupItem";