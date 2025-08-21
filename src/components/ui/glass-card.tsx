import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export const GlassCard = ({ children, className, hover = false }: GlassCardProps) => {
  return (
    <div
      className={cn(
        "bg-gradient-card backdrop-blur-xl border border-white/10 rounded-2xl shadow-glass",
        hover && "transition-all duration-300 hover:shadow-glow hover:border-primary/30",
        className
      )}
    >
      {children}
    </div>
  );
};