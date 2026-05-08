import { DocNode } from "../interfaces/DocNode";
import { DocRenderer } from "../interfaces/DocRenderer";
import { ItemType, RenderContext } from "../interfaces/RenderContext";
import { RenderEventPublisher } from "../RenderEventPublisher";

export class Paragraph implements DocNode {
  private label = "Paragraph";

  constructor(
    private text: string,
    private renderer: DocRenderer,
  ) {}
  render(): string {
    const renderedItem = this.renderer.renderParagraph(this.text);
    RenderEventPublisher.notify({
      type: this.label,
      content: `${this.text.length} chars`,
    } as RenderContext);
    return renderedItem;
  }
}
