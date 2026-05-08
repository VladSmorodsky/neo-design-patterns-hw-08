import { BaseRenderer } from "./BaseRenderer";

export class MarkdownRenderer extends BaseRenderer {
  private splitSign = "\n\n";

  renderHeader(level: number, text: string): string {
    const headerLevel = "#".repeat(level);
    return `${headerLevel} ${this.escape(text)} ${this.splitSign}`;
  }
  renderParagraph(text: string): string {
    return `${this.escape(text)} ${this.splitSign}`;
  }
  renderList(items: string[]): string {
    return (
      items.map((item) => `- ${this.escape(item)}`).join("\n") + this.splitSign
    );
  }
}
