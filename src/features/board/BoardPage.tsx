import { useEffect, useMemo, useRef } from "react";
import { DragDropContext, DropResult } from "react-beautiful-dnd";
import { useParams } from "react-router-dom";
import { AvatarStack } from "../../components/AvatarStack";
import { Panel } from "../../components/Panel";
import { Button } from "../../components/Button";
import { useWorkspaceStore } from "../../state/useWorkspaceStore";
import { Card } from "../../types/workspace";
import { ListColumn } from "../cards/ListColumn";
import { CardModal } from "../cards/CardModal";
import { SearchBar } from "../search/SearchBar";
import { NotificationCenter } from "../notifications/NotificationCenter";
import { ActivityTimeline } from "../activity/ActivityTimeline";
import { useShortcuts } from "../shortcuts/useShortcuts";
import { mockSocket } from "../../mocks/socket";

export const BoardPage = () => {
  const { boardId } = useParams();
  const boards = useWorkspaceStore((state) => state.boards);
  const lists = useWorkspaceStore((state) => state.lists);
  const cards = useWorkspaceStore((state) => state.cards);
  const members = useWorkspaceStore((state) => state.members);
  const searchQuery = useWorkspaceStore((state) => state.searchQuery);
  const moveCard = useWorkspaceStore((state) => state.moveCard);
  const undo = useWorkspaceStore((state) => state.undo);
  const redo = useWorkspaceStore((state) => state.redo);
  const setMemberPresence = useWorkspaceStore((state) => state.setMemberPresence);
  const addActivity = useWorkspaceStore((state) => state.addActivity);

  const searchRef = useRef<HTMLInputElement>(null);
  useShortcuts(() => searchRef.current?.focus());

  const board = boards.find((item) => item.id === boardId) ?? boards[0];

  useEffect(() => {
    const unsubscribePresence = mockSocket.onPresence((payload) => {
      setMemberPresence(payload.memberId, payload.online);
    });
    const unsubscribeActivity = mockSocket.onActivity((payload) => {
      addActivity({
        id: `a-${Date.now()}`,
        actorId: payload.actorId,
        message: payload.message,
        createdAt: new Date().toISOString(),
        boardId: payload.boardId
      });
    });

    const interval = window.setInterval(() => {
      const randomMember = members[Math.floor(Math.random() * members.length)];
      if (!randomMember) return;
      mockSocket.emitPresence({ memberId: randomMember.id, online: !randomMember.online });
      mockSocket.emitActivity({
        actorId: randomMember.id,
        boardId: board?.id ?? "b1",
        message: `${randomMember.name} updated a checklist item.`
      });
    }, 8000);

    return () => {
      unsubscribePresence();
      unsubscribeActivity();
      window.clearInterval(interval);
    };
  }, [addActivity, board?.id, members, setMemberPresence]);

  const normalizedCards = useMemo(() => {
    if (!searchQuery.trim()) return cards;
    const query = searchQuery.toLowerCase();
    return cards.filter(
      (card) =>
        card.title.toLowerCase().includes(query) ||
        card.description.toLowerCase().includes(query) ||
        card.labels.some((label) => label.toLowerCase().includes(query))
    );
  }, [cards, searchQuery]);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const { draggableId, source, destination } = result;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;
    moveCard(draggableId, source.droppableId, destination.droppableId, destination.index);
  };

  return (
    <div className="min-h-screen px-8 py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/40">Workspace</p>
            <h1 className="font-display text-4xl font-semibold text-ink">{board?.name}</h1>
            <p className="text-sm text-black/60">{board?.description}</p>
          </div>
          <div className="flex items-center gap-4">
            <AvatarStack members={members.slice(0, 4)} />
            <Button variant="soft">Invite</Button>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[2.1fr_1fr]">
          <div className="space-y-4">
            <SearchBar ref={searchRef} />
            <div className="flex items-center gap-2">
              <Button size="sm" variant="ghost" onClick={undo}>
                Undo
              </Button>
              <Button size="sm" variant="ghost" onClick={redo}>
                Redo
              </Button>
              <span className="text-xs text-black/50">Optimistic updates enabled</span>
            </div>
            <DragDropContext onDragEnd={onDragEnd}>
              <div className="flex gap-4 overflow-x-auto pb-4">
                {board?.listIds.map((listId, index) => {
                  const list = lists.find((item) => item.id === listId);
                  if (!list) return null;
                  const listCards = list.cardIds
                    .map((cardId) => normalizedCards.find((card) => card.id === cardId))
                    .filter((card): card is Card => Boolean(card));
                  return <ListColumn key={list.id} list={list} cards={listCards} index={index} />;
                })}
              </div>
            </DragDropContext>
          </div>

          <div className="space-y-4">
            <Panel>
              <h2 className="text-lg font-semibold text-ink">Notification center</h2>
              <NotificationCenter />
            </Panel>
            <Panel>
              <h2 className="text-lg font-semibold text-ink">Activity timeline</h2>
              <ActivityTimeline />
            </Panel>
          </div>
        </div>
      </div>
      <CardModal />
    </div>
  );
};
