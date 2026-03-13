import { useWorkspaceStore } from "../../state/useWorkspaceStore";
import { Button } from "../../components/Button";

export const NotificationCenter = () => {
  const notifications = useWorkspaceStore((state) => state.notifications);
  const toggleNotification = useWorkspaceStore((state) => state.toggleNotification);

  return (
    <div className="space-y-3">
      {notifications.map((note) => (
        <div
          key={note.id}
          className={`rounded-2xl border p-3 ${
            note.read ? "border-black/10 bg-white/70" : "border-coral/30 bg-rose-50"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-ink">{note.title}</p>
              <p className="text-sm text-black/70">{note.body}</p>
              <p className="text-xs text-black/40">{new Date(note.createdAt).toLocaleString()}</p>
            </div>
            <Button size="sm" variant="ghost" onClick={() => toggleNotification(note.id)}>
              {note.read ? "Unread" : "Mark read"}
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};
