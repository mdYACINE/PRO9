import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode, MouseEvent } from "react";

type Variant = "gold" | "outline" | "ghost";

interface Props {
  variant?: Variant;
  href?: string;
  onClick?: (e: MouseEvent) => void;
  type?: "button" | "submit";
  className?: string;
  children: ReactNode;
}

export function GoldButton({
  variant = "gold",
  className,
  children,
  href,
  onClick,
  type = "button",
}: Props) {
  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 overflow-hidden group cursor-pointer";
  const styles: Record<Variant, string> = {
    gold:
      "gradient-gold text-gold-foreground shadow-gold hover:shadow-[0_25px_70px_-15px_oklch(0.82_0.14_85/0.6)]",
    outline:
      "text-foreground border border-gold/40 hover:border-gold hover:bg-gold/10 backdrop-blur-sm",
    ghost: "text-foreground hover:bg-white/5",
  };

  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === "gold" && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className={cn(base, styles[variant], className)}
      >
        {inner}
      </motion.a>
    );
  }
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={cn(base, styles[variant], className)}
    >
      {inner}
    </motion.button>
  );
}
