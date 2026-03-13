# Offline and Optimistic Updates

## Offline Caching
- Store is persisted in `localStorage` via Zustand middleware.
- Data is restored on load and rehydrated without network requests.

## Optimistic Updates
- UI immediately reflects list and card changes.
- Undo/redo allows fast rollback without server round-trips.

## Next Steps
- Integrate TanStack Query mutations and server reconciliation.
- Add conflict resolution for concurrent edits.
