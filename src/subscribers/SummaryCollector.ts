import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";

export class SummaryCollector implements RenderEventSubscriber {
  private sectionCount = 0;
  private paragraphCount = 0;
  private listCount = 0;

  async update(context: RenderContext): Promise<void> {
    switch (context.type) {
      case "Section":
        this.sectionCount++;
        break;
      case "Paragraph":
        this.paragraphCount++;
        break;
      case "List":
        this.listCount++;
        break;
      case "RenderComplete":
        console.log(
          `[Summary] Rendered ${this.sectionCount} sections, ${this.paragraphCount} paragraphs, ${this.listCount} lists`,
        );
        break;
      case "RenderStart":
        // Ignore start event
        break;
    }
  }
}
