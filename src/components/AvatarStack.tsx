import { Member } from "../types/workspace";

export const PresenceDot = ({ online }: { online: boolean }) => {
  return (
    <span
      className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white ${
        online ? "bg-emerald-400" : "bg-slate-300"
      }`}
    />
  );
};

export const AvatarStack = ({ members }: { members: Member[] }) => {
  return (
    <div className="flex items-center -space-x-2">
      {members.map((member) => (
        <div key={member.id} className="relative h-10 w-10">
          <img
            src={member.avatar}
            alt={member.name}
            className="h-10 w-10 rounded-full border-2 border-white object-cover"
          />
          <PresenceDot online={member.online} />
        </div>
      ))}
    </div>
  );
};
