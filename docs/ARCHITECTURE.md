# Architecture

This project is structured as a modular, feature-first React app. UI primitives are in `src/components`, while feature-specific logic lives in `src/features`. The global workspace state lives in a single Zustand store with local persistence for offline caching.

## State Management
- `useWorkspaceStore` holds boards, lists, cards, comments, notifications, activity, and members.
- Undo/redo is implemented with snapshots for user-facing recovery.
- Local storage persistence provides offline-first UX without backend dependencies.

## Data Flow
- UI renders from Zustand store selectors.
- Drag-and-drop updates the list/card order.
- Card editor updates the card entity and logs to history.
- Mock socket emits presence and activity events to simulate realtime.

## Realtime Strategy (Mocked)
- `mockSocket` emits presence/activity events.
- Subscribed in `BoardPage` to demonstrate real-time flow.
- Easily replaced with a real WebSocket or MSW endpoint.
