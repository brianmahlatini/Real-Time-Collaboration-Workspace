export type ID = string;

export type Member = {
  id: ID;
  name: string;
  role: "owner" | "admin" | "member";
  avatar: string;
  online: boolean;
};

export type Card = {
  id: ID;
  title: string;
  description: string;
  labels: string[];
  assigneeIds: ID[];
  dueDate?: string;
  checklist: { id: ID; text: string; done: boolean }[];
  commentsCount: number;
};

export type List = {
  id: ID;
  title: string;
  cardIds: ID[];
};

export type Board = {
  id: ID;
  name: string;
  description: string;
  listIds: ID[];
};

export type Comment = {
  id: ID;
  cardId: ID;
  authorId: ID;
  body: string;
  createdAt: string;
  parentId?: ID;
};

export type Activity = {
  id: ID;
  actorId: ID;
  message: string;
  createdAt: string;
  boardId: ID;
};

export type Notification = {
  id: ID;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
};
