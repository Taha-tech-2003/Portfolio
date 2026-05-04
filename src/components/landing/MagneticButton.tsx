"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type MagneticButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary:
    "border-emerald-400/40 bg-emerald-500 text-emerald-950 hover:bg-emerald-300",
  secondary:
    "border-white/10 bg-white/[0.06] text-white hover:border-white/20 hover:bg-white/[0.1]",
  ghost:
    "border-transparent bg-transparent text-gray-300 hover:bg-white/[0.06] hover:text-white",
};

export function MagneticButton({
  children,
  className,
  icon,
  variant = "secondary",
  ...props
}: MagneticButtonProps) {
  return (
    <a
      className={clsx(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition-[background,border-color,color,transform] duration-200 hover:-translate-y-0.5",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
      {icon}
    </a>
  );
}
