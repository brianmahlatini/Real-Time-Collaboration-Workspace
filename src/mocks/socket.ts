type Handler<T> = (payload: T) => void;

export type PresencePayload = { memberId: string; online: boolean };
export type ActivityPayload = { message: string; actorId: string; boardId: string };

class MockSocket {
  private presenceHandlers = new Set<Handler<PresencePayload>>();
  private activityHandlers = new Set<Handler<ActivityPayload>>();

  onPresence(handler: Handler<PresencePayload>) {
    this.presenceHandlers.add(handler);
    return () => this.presenceHandlers.delete(handler);
  }

  onActivity(handler: Handler<ActivityPayload>) {
    this.activityHandlers.add(handler);
    return () => this.activityHandlers.delete(handler);
  }

  emitPresence(payload: PresencePayload) {
    this.presenceHandlers.forEach((handler) => handler(payload));
  }

  emitActivity(payload: ActivityPayload) {
    this.activityHandlers.forEach((handler) => handler(payload));
  }
}

export const mockSocket = new MockSocket();
