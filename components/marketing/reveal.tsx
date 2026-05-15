import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <div
      className={cn("motion-safe:animate-enter-up", className)}
      style={{ "--reveal-delay": `${delay}s`, animationDelay: "var(--reveal-delay)" } as CSSProperties}
    >
      {children}
    </div>
  );
}
