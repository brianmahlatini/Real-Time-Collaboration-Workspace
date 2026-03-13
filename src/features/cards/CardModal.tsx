import { useEffect, useMemo, useState } from "react";
import { Modal } from "../../components/Modal";
import { useWorkspaceStore } from "../../state/useWorkspaceStore";
import { ThreadedComments } from "../comments/ThreadedComments";
import { Button } from "../../components/Button";

export const CardModal = () => {
  const activeCardId = useWorkspaceStore((state) => state.activeCardId);
  const closeCard = useWorkspaceStore((state) => state.closeCard);
  const cards = useWorkspaceStore((state) => state.cards);
  const updateCard = useWorkspaceStore((state) => state.updateCard);

  const card = useMemo(
    () => cards.find((item) => item.id === activeCardId),
    [cards, activeCardId]
  );

  const [draft, setDraft] = useState({ title: card?.title ?? "", description: card?.description ?? "" });

  useEffect(() => {
    if (card) {
      setDraft({ title: card.title, description: card.description });
    }
  }, [card]);

  if (!card) {
    return <Modal open={false} onClose={closeCard} />;
  }

  const save = () => {
    updateCard(card.id, { title: draft.title, description: draft.description });
    closeCard();
  };

  return (
    <Modal open={Boolean(card)} onClose={closeCard}>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div>
          <input
            value={draft.title}
            onChange={(event) => setDraft((prev) => ({ ...prev, title: event.target.value }))}
            className="w-full border-b border-black/10 pb-2 text-2xl font-semibold text-ink focus:outline-none"
          />
          <textarea
            value={draft.description}
            onChange={(event) => setDraft((prev) => ({ ...prev, description: event.target.value }))}
            rows={6}
            className="mt-3 w-full rounded-2xl border border-black/10 bg-white/70 p-3 text-sm text-ink focus:outline-none"
          />
          <div className="mt-4 flex gap-3">
            <Button onClick={save}>Save changes</Button>
            <Button variant="ghost" onClick={closeCard}>
              Cancel
            </Button>
          </div>
          <div className="mt-8">
            <h4 className="text-lg font-semibold text-ink">Threaded comments</h4>
            <ThreadedComments cardId={card.id} />
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
            <h5 className="text-sm font-semibold text-ink">Checklist</h5>
            <div className="mt-2 space-y-2">
              {card.checklist.map((item) => (
                <label key={item.id} className="flex items-center gap-2 text-sm text-black/70">
                  <input type="checkbox" checked={item.done} readOnly />
                  <span>{item.text}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
            <h5 className="text-sm font-semibold text-ink">Due date</h5>
            <p className="text-sm text-black/70">{card.dueDate ?? "No due date"}</p>
          </div>
        </div>
      </div>
    </Modal>
  );
};
