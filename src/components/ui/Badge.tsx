"use client";

import { BadgeProps } from "./types";

const statusStyles: Record<string, string> = {
  implemented: "badge-implemented",
  prototype: "badge-prototype",
  experimental: "badge-experimental",
  architecture: "badge-architecture",
  specification: "badge-specification",
  "working-paper": "badge-working-paper",
  "research-concept": "badge-research-concept",
  emerging: "badge-emerging",
  superseded: "badge-superseded",
  verified: "badge-implemented",
  partial: "badge-prototype",
  "local-only": "badge-experimental",
  research: "badge-research-concept",
  "not-tested": "badge-superseded",
};

export function Badge({ status, children, className = "" }: BadgeProps) {
  const statusKey = status.toLowerCase().replace(/\s+/g, "-");
  const styleClass = statusStyles[statusKey] || "badge-emerging";
  
  return (
    <span className={`badge ${styleClass} ${className}`}>
      {children || status}
    </span>
  );
}

export function StatusBadge({ status, className = "" }: { status: string; className?: string }) {
  return <Badge status={status} className={className} />;
}