import { DocNode } from "../interfaces/DocNode";
import { DocRenderer } from "../interfaces/DocRenderer";
import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventPublisher } from "../RenderEventPublisher";

export class Section implements DocNode {
  private label = "Section";

  constructor(
    private title: string,
    private renderer: DocRenderer,
    private children: DocNode[] = [],
    private level: number = 1,
  ) {}

  add(child: DocNode): void {
    this.children.push(child);
  }

  render(): string {
    let text = this.renderer.renderHeader(this.level, this.title);
    this.children.forEach((child) => {
      text += child.render();
    });

    RenderEventPublisher.notify({
      type: this.label,
      content: `${this.title} , level ${this.level}`,
    } as RenderContext);

    return text;
  }
}
