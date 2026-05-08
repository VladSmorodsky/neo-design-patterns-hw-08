import { RenderContext } from "./interfaces/RenderContext";
import { RenderEventSubscriber } from "./interfaces/RenderEventSubscriber";

export class RenderEventPublisher {
  private static subscribers: Set<RenderEventSubscriber> = new Set();

  static subscribe(subscriber: RenderEventSubscriber): void {
    this.subscribers.add(subscriber);
  }

  static unsubscribe(subscriber: RenderEventSubscriber): void {
    this.subscribers.delete(subscriber);
  }

  static async notify(context: RenderContext): Promise<void> {
    const tasks = Array.from(this.subscribers).map((subscriber) =>
      subscriber.update(context),
    );
    await Promise.allSettled(tasks);
  }
}
