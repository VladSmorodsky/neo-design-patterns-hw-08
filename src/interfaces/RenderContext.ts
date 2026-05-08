export type ItemType = "Section" | "Paragraph" | "List" | "RenderStart" | "RenderComplete";

export interface RenderContext {
  type: ItemType;
  content: string;
  level?: number;
  items?: string[];
  renderTime?: number;
}
