export const Badge = ({ label }: { label: string }) => {
  return (
    <span className="rounded-full border border-black/10 bg-white/70 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-ink">
      {label}
    </span>
  );
};
