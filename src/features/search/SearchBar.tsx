import { forwardRef } from "react";
import { useWorkspaceStore } from "../../state/useWorkspaceStore";

export const SearchBar = forwardRef<HTMLInputElement>((_, ref) => {
  const searchQuery = useWorkspaceStore((state) => state.searchQuery);
  const setSearchQuery = useWorkspaceStore((state) => state.setSearchQuery);

  return (
    <div className="flex items-center gap-3 rounded-full border border-black/10 bg-white/70 px-4 py-2">
      <span className="text-sm font-semibold uppercase tracking-wide text-black/40">Search</span>
      <input
        ref={ref}
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        className="w-full bg-transparent text-sm font-semibold text-ink placeholder:text-black/30 focus:outline-none"
        placeholder="Find cards, tags, or people"
      />
      <span className="rounded-full border border-black/10 bg-white px-2 py-1 text-xs font-semibold text-black/50">
        Ctrl + K
      </span>
    </div>
  );
});

SearchBar.displayName = "SearchBar";
