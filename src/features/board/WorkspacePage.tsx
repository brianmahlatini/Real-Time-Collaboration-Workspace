import { Link } from "react-router-dom";
import { Panel } from "../../components/Panel";
import { useWorkspaceStore } from "../../state/useWorkspaceStore";
import { Badge } from "../../components/Badge";

export const WorkspacePage = () => {
  const boards = useWorkspaceStore((state) => state.boards);

  return (
    <div className="min-h-screen px-8 py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/40">Real-Time Collaboration</p>
          <h1 className="font-display text-4xl font-semibold text-ink">Workspace overview</h1>
          <p className="text-sm text-black/60">
            Built like a Trello board fused with Slack-style presence and timelines.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-2">
          {boards.map((board) => (
            <Link key={board.id} to={`/board/${board.id}`}>
              <Panel className="transition hover:-translate-y-1 hover:shadow-soft">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-ink">{board.name}</h2>
                    <p className="text-sm text-black/60">{board.description}</p>
                  </div>
                  <Badge label="Active" />
                </div>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-black/50">
                  <span>Lists</span>
                  <span className="font-semibold text-ink">{board.listIds.length}</span>
                  <span>Members</span>
                  <span className="font-semibold text-ink">4</span>
                </div>
              </Panel>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
