import { useMemo, useState } from "react";
import { useWorkspaceStore } from "../../state/useWorkspaceStore";
import { Comment } from "../../types/workspace";
import { Button } from "../../components/Button";

const highlightMentions = (text: string) => {
  const parts = text.split(/(@[\w\s]+?)(?=\s|$)/g);
  return parts.map((part, index) => {
    if (part.startsWith("@")) {
      return (
        <span key={`${part}-${index}`} className="font-semibold text-ocean">
          {part}
        </span>
      );
    }
    return <span key={`${part}-${index}`}>{part}</span>;
  });
};

export const ThreadedComments = ({ cardId }: { cardId: string }) => {
  const allComments = useWorkspaceStore((state) => state.comments);
  const members = useWorkspaceStore((state) => state.members);
  const addComment = useWorkspaceStore((state) => state.addComment);
  const [message, setMessage] = useState("");

  const comments = useMemo(
    () => allComments.filter((comment) => comment.cardId === cardId),
    [allComments, cardId]
  );

  const submit = () => {
    if (!message.trim()) return;
    const newComment: Comment = {
      id: `cm-${Date.now()}`,
      cardId,
      authorId: members[0]?.id ?? "m1",
      body: message,
      createdAt: new Date().toISOString()
    };
    addComment(newComment);
    setMessage("");
  };

  return (
    <div className="space-y-3">
      <div className="space-y-3">
        {comments.map((comment) => {
          const author = members.find((member) => member.id === comment.authorId);
          return (
            <div key={comment.id} className="flex gap-3 rounded-2xl border border-black/10 bg-white/70 p-3">
              <img
                src={author?.avatar}
                alt={author?.name}
                className="h-10 w-10 rounded-full"
              />
              <div>
                <p className="text-sm font-semibold text-ink">{author?.name}</p>
                <p className="text-sm text-black/70">{highlightMentions(comment.body)}</p>
                <p className="text-xs text-black/40">{new Date(comment.createdAt).toLocaleString()}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="rounded-2xl border border-black/10 bg-white/70 p-3">
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={3}
          className="w-full resize-none bg-transparent text-sm text-ink focus:outline-none"
          placeholder="Write a comment, use @name to mention"
        />
        <div className="flex justify-end">
          <Button size="sm" onClick={submit}>
            Send
          </Button>
        </div>
      </div>
    </div>
  );
};
