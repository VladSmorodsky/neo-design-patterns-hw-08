import { BaseRenderer } from "./BaseRenderer";

export class PlainTextRenderer extends BaseRenderer {
  private levelSign = " ";
  private listSign = "-";

  renderHeader(level: number, text: string): string {
    return `${this.levelSign.repeat(level)} ${text}\n`;
  }
  renderParagraph(text: string): string {
    return `${text}\n`;
  }
  renderList(items: string[]): string {
    return items.map((item) => `${this.listSign} ${item}`).join("\n") + "\n";
  }
}
