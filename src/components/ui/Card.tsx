"use client";

import { forwardRef, HTMLAttributes } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "project" | "evidence" | "threat" | "research";
  hover?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className = "", variant = "default", hover = true, children, ...props }, ref) => {
    const variants = {
      default: "bg-raised-dark border border-border rounded-card p-6 transition-all duration-200",
      project: "bg-raised-dark border border-border rounded-card p-6 transition-all duration-200",
      evidence: "bg-raised-dark border border-border rounded-card p-6 transition-all duration-200",
      threat: "bg-raised-dark border border-border rounded-card p-6 transition-all duration-200",
      research: "bg-raised-dark border border-border rounded-card p-6 transition-all duration-200",
    };

    const hoverStyles = hover ? "hover:border-primary-red/30 hover:shadow-[0_0_20px_rgba(226,59,59,0.05)]" : "";

    return (
      <div
        ref={ref}
        className={`${variants[variant]} ${hoverStyles} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";