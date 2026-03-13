import { useEffect } from "react";
import { useWorkspaceStore } from "../../state/useWorkspaceStore";

export const useShortcuts = (focusSearch: () => void) => {
  const undo = useWorkspaceStore((state) => state.undo);
  const redo = useWorkspaceStore((state) => state.redo);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const isCmd = event.metaKey || event.ctrlKey;
      if (isCmd && event.key.toLowerCase() === "k") {
        event.preventDefault();
        focusSearch();
      }
      if (isCmd && event.key.toLowerCase() === "z" && !event.shiftKey) {
        event.preventDefault();
        undo();
      }
      if (isCmd && (event.key.toLowerCase() === "y" || (event.key.toLowerCase() === "z" && event.shiftKey))) {
        event.preventDefault();
        redo();
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [undo, redo, focusSearch]);
};
