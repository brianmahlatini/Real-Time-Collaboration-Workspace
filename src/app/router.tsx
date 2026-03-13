import { createBrowserRouter } from "react-router-dom";
import { WorkspacePage } from "../features/board/WorkspacePage";
import { BoardPage } from "../features/board/BoardPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <WorkspacePage />
  },
  {
    path: "/board/:boardId",
    element: <BoardPage />
  }
]);
