import { DocNode } from "../interfaces/DocNode";
import { DocRenderer } from "../interfaces/DocRenderer";
import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventPublisher } from "../RenderEventPublisher";

export class List implements DocNode {
  private label = "List";

  constructor(
    private items: string[],
    private renderer: DocRenderer,
  ) {}
  render(): string {
    const renderedItem = this.renderer.renderList(this.items);

    RenderEventPublisher.notify({
      type: this.label,
      content: `${this.items.length} items`,
    } as RenderContext);

    return renderedItem;
  }
}
