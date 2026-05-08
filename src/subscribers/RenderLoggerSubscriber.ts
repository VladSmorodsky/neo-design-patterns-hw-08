import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";

export class RenderLoggerSubscriber implements RenderEventSubscriber {
  async update(context: RenderContext): Promise<void> {
    console.log(`[Log] Rendered ${context.type} (${context.content})`);
  }
}
