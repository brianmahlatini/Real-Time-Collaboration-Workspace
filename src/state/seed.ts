import { Activity, Board, Card, Comment, List, Member, Notification } from "../types/workspace";

export const members: Member[] = [
  {
    id: "m1",
    name: "Kira Santos",
    role: "owner",
    avatar: "https://i.pravatar.cc/80?img=32",
    online: true
  },
  {
    id: "m2",
    name: "Ibrahim Noor",
    role: "admin",
    avatar: "https://i.pravatar.cc/80?img=12",
    online: true
  },
  {
    id: "m3",
    name: "Sofia Mills",
    role: "member",
    avatar: "https://i.pravatar.cc/80?img=5",
    online: false
  },
  {
    id: "m4",
    name: "Levi Park",
    role: "member",
    avatar: "https://i.pravatar.cc/80?img=15",
    online: true
  }
];

export const boards: Board[] = [
  {
    id: "b1",
    name: "Nova Launch",
    description: "Cross-team delivery for the Nova release.",
    listIds: ["l1", "l2", "l3"]
  }
];

export const lists: List[] = [
  { id: "l1", title: "Backlog", cardIds: ["c1", "c2", "c3"] },
  { id: "l2", title: "In Progress", cardIds: ["c4", "c5"] },
  { id: "l3", title: "Review + QA", cardIds: ["c6"] }
];

export const cards: Card[] = [
  {
    id: "c1",
    title: "Realtime presence indicators",
    description: "Show avatars with live online states and idle badges.",
    labels: ["Realtime", "UI"],
    assigneeIds: ["m2"],
    dueDate: "2026-03-22",
    checklist: [
      { id: "chk1", text: "Presence ping service", done: true },
      { id: "chk2", text: "Avatar overlay", done: false }
    ],
    commentsCount: 3
  },
  {
    id: "c2",
    title: "Card modal editor",
    description: "Modal should support markdown, mentions, and file stubs.",
    labels: ["Editor"],
    assigneeIds: ["m1", "m3"],
    dueDate: "2026-03-19",
    checklist: [],
    commentsCount: 6
  },
  {
    id: "c3",
    title: "Activity timeline",
    description: "Merge project and chat activity into a unified feed.",
    labels: ["Insights"],
    assigneeIds: ["m4"],
    dueDate: "2026-03-28",
    checklist: [],
    commentsCount: 2
  },
  {
    id: "c4",
    title: "Offline cache + optimistic updates",
    description: "Sync local changes when the socket reconnects.",
    labels: ["Offline", "Reliability"],
    assigneeIds: ["m2"],
    dueDate: "2026-03-20",
    checklist: [
      { id: "chk3", text: "Local persistence", done: true },
      { id: "chk4", text: "Conflict banners", done: false }
    ],
    commentsCount: 1
  },
  {
    id: "c5",
    title: "Search + mentions",
    description: "Global search with keyboard focus and quick mentions.",
    labels: ["Search"],
    assigneeIds: ["m1"],
    dueDate: "2026-03-24",
    checklist: [],
    commentsCount: 4
  },
  {
    id: "c6",
    title: "Notifications center",
    description: "Unread badges, filters, and do-not-disturb.",
    labels: ["UX"],
    assigneeIds: ["m3"],
    dueDate: "2026-03-26",
    checklist: [],
    commentsCount: 2
  }
];

export const comments: Comment[] = [
  {
    id: "cm1",
    cardId: "c1",
    authorId: "m2",
    body: "We can stream presence via heartbeat every 5s.",
    createdAt: "2026-03-12T09:12:00Z"
  },
  {
    id: "cm2",
    cardId: "c1",
    authorId: "m1",
    body: "Let's surface idle state after 2 minutes.",
    createdAt: "2026-03-12T10:45:00Z"
  },
  {
    id: "cm3",
    cardId: "c1",
    authorId: "m4",
    body: "@Ibrahim Noor can you add the avatar ring animation?",
    createdAt: "2026-03-12T12:15:00Z"
  },
  {
    id: "cm4",
    cardId: "c2",
    authorId: "m3",
    body: "Modal typography feels cramped. Should we widen it?",
    createdAt: "2026-03-11T14:15:00Z"
  }
];

export const activities: Activity[] = [
  {
    id: "a1",
    actorId: "m1",
    message: "Moved \"Offline cache + optimistic updates\" to In Progress.",
    createdAt: "2026-03-12T13:40:00Z",
    boardId: "b1"
  },
  {
    id: "a2",
    actorId: "m2",
    message: "Added mention support in card comments.",
    createdAt: "2026-03-12T16:08:00Z",
    boardId: "b1"
  }
];

export const notifications: Notification[] = [
  {
    id: "n1",
    title: "Design review",
    body: "Kira left feedback on the card modal layout.",
    createdAt: "2026-03-12T18:01:00Z",
    read: false
  },
  {
    id: "n2",
    title: "Mentioned in comments",
    body: "@Ibrahim Noor asked for your input on avatars.",
    createdAt: "2026-03-12T20:45:00Z",
    read: false
  }
];
