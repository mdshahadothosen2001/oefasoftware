import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "gradient" | "outline";
  className?: string;
}

const Badge = ({ children, variant = "default", className = "" }: BadgeProps) => {
  const base = "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-wide";
  const variants = {
    default: "bg-accent/10 text-accent",
    gradient: "gradient-bg text-accent-foreground",
    outline: "border border-border text-muted-foreground",
  };

  return <span className={`${base} ${variants[variant]} ${className}`}>{children}</span>;
};

export default Badge;
