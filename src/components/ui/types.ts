export interface BadgeProps {
  status: string;
  children?: React.ReactNode;
  className?: string;
}

export interface SlashProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  animated?: boolean;
}

export interface CardProps {
  variant?: "default" | "project" | "evidence" | "threat" | "research";
  hover?: boolean;
  className?: string;
  children: React.ReactNode;
}

export interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}