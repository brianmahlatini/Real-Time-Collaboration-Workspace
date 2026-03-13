import { Card } from "../../types/workspace";
import { Badge } from "../../components/Badge";
import { useWorkspaceStore } from "../../state/useWorkspaceStore";

export const CardItem = ({ card }: { card: Card }) => {
  const openCard = useWorkspaceStore((state) => state.openCard);
  const members = useWorkspaceStore((state) => state.members);

  const assignees = members.filter((member) => card.assigneeIds.includes(member.id));

  return (
    <button
      type="button"
      onClick={() => openCard(card.id)}
      className="w-full rounded-2xl border border-black/10 bg-white/90 p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <p className="text-sm font-semibold text-ink">{card.title}</p>
      <p className="mt-1 text-xs text-black/60">{card.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {card.labels.map((label) => (
          <Badge key={label} label={label} />
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-1">
          {assignees.map((member) => (
            <img
              key={member.id}
              src={member.avatar}
              alt={member.name}
              className="h-6 w-6 rounded-full border border-white"
            />
          ))}
        </div>
        <span className="text-xs text-black/50">{card.commentsCount} comments</span>
      </div>
    </button>
  );
};
