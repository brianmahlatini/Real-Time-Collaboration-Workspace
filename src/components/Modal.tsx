import { ReactNode } from "react";

export const Modal = ({
  open,
  onClose,
  children
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
        <button
          type="button"
          className="ml-auto mb-3 block rounded-full border border-black/10 px-3 py-1 text-xs font-semibold uppercase"
          onClick={onClose}
        >
          Close
        </button>
        {children}
      </div>
    </div>
  );
};
