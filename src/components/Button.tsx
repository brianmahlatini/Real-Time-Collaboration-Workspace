import { ReactNode } from "react";
import clsx from "clsx";

export const Button = ({
  children,
  onClick,
  variant = "primary",
  size = "md"
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "soft";
  size?: "sm" | "md";
}) => {
  const classes = clsx(
    "inline-flex items-center gap-2 rounded-full font-semibold transition",
    size === "sm" ? "px-3 py-1.5 text-sm" : "px-4 py-2",
    variant === "primary" && "bg-ink text-white hover:bg-black",
    variant === "ghost" && "bg-transparent text-ink hover:bg-black/5",
    variant === "soft" && "bg-white/80 text-ink hover:bg-white"
  );

  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
};
