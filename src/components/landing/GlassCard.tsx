import type { HTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type GlassCardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  as?: "article" | "section" | "div";
};

export function GlassCard({
  as: Component = "div",
  children,
  className,
  ...props
}: GlassCardProps) {
  return (
    <Component
      className={clsx(
        "premium-glass rounded-lg border border-white/10 bg-white/[0.055] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-xl",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
