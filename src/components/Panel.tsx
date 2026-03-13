import { ReactNode } from "react";

export const Panel = ({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div className={`glass card-shadow rounded-3xl border border-white/60 p-5 ${className}`}>
      {children}
    </div>
  );
};
