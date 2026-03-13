import { ReactNode } from "react";

export const IconButton = ({
  children,
  onClick,
  label
}: {
  children: ReactNode;
  onClick?: () => void;
  label: string;
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="h-10 w-10 rounded-full border border-black/10 bg-white/70 text-ink transition hover:-translate-y-0.5 hover:bg-white"
    >
      {children}
    </button>
  );
};
