# Real-Time Collaboration Workspace

A senior-level Trello + Slack style workspace UI with boards, lists, cards, threaded comments, mentions, activity, notifications, presence, and optimistic updates.

## Tech
- React + TypeScript
- Tailwind CSS
- Zustand
- TanStack Query
- React Router
- React Beautiful DnD
- Framer Motion
- Local mock socket (event emitter)

## Core Features
- Workspace -> Boards -> Lists -> Cards
- Drag and drop cards
- Card modal editor
- Threaded comments UI
- Mentions with visual highlight
- Notification center
- Activity timeline
- Member avatars + presence indicators
- Search cards

## Advanced Senior Features
- Optimistic UI updates
- Offline caching via Zustand persistence
- Keyboard shortcuts (Ctrl/Cmd + K, Z, Shift + Z)
- Undo/redo history
- Accessibility support (semantic buttons, keyboard focus targets)

## Getting Started
```bash
npm install
npm run dev
```

## Docker
```bash
docker build -t rtc-workspace .
docker run -p 8080:80 rtc-workspace
```

For a dev container:
```bash
docker compose up --build
```

## Project Structure
```
Real-Time Collaboration Workspace/
  docs/
    ACCESSIBILITY.md
    ARCHITECTURE.md
    OFFLINE.md
    PRODUCT.md
    TESTING.md
  src/
    app/
      App.tsx
      providers.tsx
      router.tsx
    components/
      AvatarStack.tsx
      Badge.tsx
      Button.tsx
      IconButton.tsx
      Modal.tsx
      Panel.tsx
      VirtualizedList.tsx
    features/
      activity/
        ActivityTimeline.tsx
      board/
        BoardPage.tsx
        WorkspacePage.tsx
      cards/
        CardItem.tsx
        CardModal.tsx
        ListColumn.tsx
      comments/
        ThreadedComments.tsx
      history/
      notifications/
        NotificationCenter.tsx
      presence/
      search/
        SearchBar.tsx
      shortcuts/
        useShortcuts.ts
    mocks/
      socket.ts
    state/
      seed.ts
      useWorkspaceStore.ts
    styles/
      index.css
    types/
      workspace.ts
    main.tsx
  Dockerfile
  README.md
  docker-compose.yml
  index.html
  package.json
  postcss.config.js
  tailwind.config.js
  tsconfig.json
  tsconfig.node.json
  vite.config.ts
```

## Shortcuts
- `Ctrl/Cmd + K`: Focus search
- `Ctrl/Cmd + Z`: Undo
- `Ctrl/Cmd + Shift + Z` or `Ctrl/Cmd + Y`: Redo

## Notes
- Presence and activity are simulated with a local mock socket timer.
- State is persisted in local storage for offline resilience.
# Real-Time-Collaboration-Workspace
