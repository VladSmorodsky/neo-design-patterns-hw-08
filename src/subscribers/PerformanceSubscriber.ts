import { performance } from "perf_hooks";
import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";

export class PerformanceSubscriber implements RenderEventSubscriber {
  private startTime: number | null = null;

  async update(context: RenderContext): Promise<void> {
    if (context.type === "RenderStart") {
      this.startTime = performance.now();
    } else if (context.type === "RenderComplete") {
      if (this.startTime !== null) {
        const totalTime = Math.round(performance.now() - this.startTime);
        console.log(`[Performance] Total render time: ${totalTime}ms`);
        this.startTime = null;
      }
    }
  }
}
