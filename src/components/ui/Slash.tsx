"use client";

import { SlashProps } from "./types";

export function Slash({ size = "md", className = "", animated = false, rotate = 0 }: SlashProps & { rotate?: number }) {
  const sizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
  };

  return (
    <span
      className={`slash-red ${sizes[size]} select-none ${animated ? "animate-pulse" : ""} ${rotate ? `rotate-${rotate}` : ""} ${className}`}
      aria-hidden="true"
      style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined }}
    >
      /
    </span>
  );
}

export function LogoMark({ size = "lg", className = "" }: { size?: "sm" | "md" | "lg" | "xl"; className?: string }) {
  const sizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl",
    xl: "text-2xl",
  };

  return (
    <span className={`font-semibold tracking-tight ${sizes[size]} ${className}`} aria-label="Anti-Illogical">
      A<Slash size={size} />I
    </span>
  );
}