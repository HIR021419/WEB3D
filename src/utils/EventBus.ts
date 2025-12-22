type EventCallback<T> = (payload: T) => void;

export default class EventBus {
    private static listeners = new Map<string, Set<Function>>();

    static on<T>(event: string, callback: EventCallback<T>) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, new Set());
        }
        this.listeners.get(event)!.add(callback);
    }

    static off<T>(event: string, callback: EventCallback<T>) {
        this.listeners.get(event)?.delete(callback);
    }

    static emit<T>(event: string, payload: T) {
        this.listeners.get(event)?.forEach(cb => cb(payload));
    }
}
