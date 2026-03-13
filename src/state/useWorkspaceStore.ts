import { create } from "zustand";
import { persist } from "zustand/middleware";
import { activities, boards, cards, comments, lists, members, notifications } from "./seed";
import { Activity, Board, Card, Comment, List, Member, Notification } from "../types/workspace";

export type WorkspaceSnapshot = {
  lists: List[];
  cards: Card[];
  comments: Comment[];
  activities: Activity[];
  notifications: Notification[];
};

const clone = <T,>(value: T): T => structuredClone(value);

const createSnapshot = (state: WorkspaceState): WorkspaceSnapshot => ({
  lists: clone(state.lists),
  cards: clone(state.cards),
  comments: clone(state.comments),
  activities: clone(state.activities),
  notifications: clone(state.notifications)
});

export type WorkspaceState = {
  boards: Board[];
  lists: List[];
  cards: Card[];
  comments: Comment[];
  activities: Activity[];
  notifications: Notification[];
  members: Member[];
  selectedBoardId: string;
  activeCardId?: string;
  searchQuery: string;
  past: WorkspaceSnapshot[];
  future: WorkspaceSnapshot[];
  moveCard: (cardId: string, sourceListId: string, destListId: string, destIndex: number) => void;
  updateCard: (cardId: string, patch: Partial<Card>) => void;
  addComment: (comment: Comment) => void;
  addActivity: (activity: Activity) => void;
  setMemberPresence: (memberId: string, online: boolean) => void;
  toggleNotification: (id: string) => void;
  openCard: (cardId: string) => void;
  closeCard: () => void;
  setSearchQuery: (query: string) => void;
  undo: () => void;
  redo: () => void;
};

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set, get) => ({
      boards,
      lists,
      cards,
      comments,
      activities,
      notifications,
      members,
      selectedBoardId: boards[0]?.id ?? "",
      activeCardId: undefined,
      searchQuery: "",
      past: [],
      future: [],
      moveCard: (cardId, sourceListId, destListId, destIndex) => {
        const snapshot = createSnapshot(get());
        set((state) => {
          const sourceList = state.lists.find((list) => list.id === sourceListId);
          const destList = state.lists.find((list) => list.id === destListId);
          if (!sourceList || !destList) return state;
          const nextSourceIds = sourceList.cardIds.filter((id) => id !== cardId);
          const nextDestIds = [...destList.cardIds];
          nextDestIds.splice(destIndex, 0, cardId);

          return {
            lists: state.lists.map((list) => {
              if (list.id === sourceListId) return { ...list, cardIds: nextSourceIds };
              if (list.id === destListId) return { ...list, cardIds: nextDestIds };
              return list;
            }),
            past: [...state.past, snapshot],
            future: []
          };
        });
      },
      updateCard: (cardId, patch) => {
        const snapshot = createSnapshot(get());
        set((state) => ({
          cards: state.cards.map((card) => (card.id === cardId ? { ...card, ...patch } : card)),
          past: [...state.past, snapshot],
          future: []
        }));
      },
      addComment: (comment) => {
        const snapshot = createSnapshot(get());
        set((state) => ({
          comments: [comment, ...state.comments],
          cards: state.cards.map((card) =>
            card.id === comment.cardId ? { ...card, commentsCount: card.commentsCount + 1 } : card
          ),
          past: [...state.past, snapshot],
          future: []
        }));
      },
      addActivity: (activity) => {
        set((state) => ({ activities: [activity, ...state.activities] }));
      },
      setMemberPresence: (memberId, online) => {
        set((state) => ({
          members: state.members.map((member) =>
            member.id === memberId ? { ...member, online } : member
          )
        }));
      },
      toggleNotification: (id) => {
        set((state) => ({
          notifications: state.notifications.map((note) =>
            note.id === id ? { ...note, read: !note.read } : note
          )
        }));
      },
      openCard: (cardId) => set({ activeCardId: cardId }),
      closeCard: () => set({ activeCardId: undefined }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      undo: () => {
        const { past, future } = get();
        if (past.length === 0) return;
        const previous = past[past.length - 1];
        const snapshot = createSnapshot(get());
        set((state) => ({
          ...previous,
          past: state.past.slice(0, -1),
          future: [snapshot, ...future]
        }));
      },
      redo: () => {
        const { past, future } = get();
        if (future.length === 0) return;
        const next = future[0];
        const snapshot = createSnapshot(get());
        set((state) => ({
          ...next,
          past: [...past, snapshot],
          future: state.future.slice(1)
        }));
      }
    }),
    {
      name: "rt-workspace-store",
      partialize: (state) => ({
        boards: state.boards,
        lists: state.lists,
        cards: state.cards,
        comments: state.comments,
        activities: state.activities,
        notifications: state.notifications,
        members: state.members
      })
    }
  )
);
