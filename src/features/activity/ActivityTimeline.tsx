import { useWorkspaceStore } from "../../state/useWorkspaceStore";
import { VirtualizedList } from "../../components/VirtualizedList";

export const ActivityTimeline = () => {
  const activities = useWorkspaceStore((state) => state.activities);
  const members = useWorkspaceStore((state) => state.members);

  return (
    <VirtualizedList
      items={activities}
      itemHeight={110}
      height={320}
      renderItem={(activity) => {
        const actor = members.find((member) => member.id === activity.actorId);
        return (
          <div key={activity.id} className="mb-3 flex items-start gap-3 rounded-2xl border border-black/10 bg-white/70 p-3">
            <img src={actor?.avatar} alt={actor?.name} className="h-10 w-10 rounded-full" />
            <div>
              <p className="text-sm font-semibold text-ink">{actor?.name}</p>
              <p className="text-sm text-black/70">{activity.message}</p>
              <p className="text-xs text-black/40">{new Date(activity.createdAt).toLocaleString()}</p>
            </div>
          </div>
        );
      }}
    />
  );
};
