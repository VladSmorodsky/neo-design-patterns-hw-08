import { writeFileSync } from "fs";
import { RendererFactory, RendererType } from "./factories/RendererFactory";
import { Section } from "./nodes/Section";
import { Paragraph } from "./nodes/Paragraph";
import { List } from "./nodes/List";
import { RenderLoggerSubscriber } from "./subscribers/RenderLoggerSubscriber";
import { RenderEventPublisher } from "./RenderEventPublisher";
import { SummaryCollector } from "./subscribers/SummaryCollector";
import { PerformanceSubscriber } from "./subscribers/PerformanceSubscriber";

function createDocument(format: RendererType): string {
  const renderer = RendererFactory.create(format);
  const doc = new Section("Структурні патерни", renderer, [], 1);

  const patterns = new Section(
    "Основні патерни",
    renderer,
    [
      new Paragraph("Розглянемо два важливих структурних патерни.", renderer),
      new Section(
        "Composite",
        renderer,
        [
          new Paragraph(
            "Дозволяє створювати деревоподібні структури об'єктів.",
            renderer,
          ),
          new List(
            ["Спрощує структуру", "Гнучкий код", "Легка підтримка"],
            renderer,
          ),
        ],
        2,
      ),
      new Section(
        "Bridge",
        renderer,
        [
          new Paragraph("Розділяє абстракцію та реалізацію.", renderer),
          new List(["Незалежні зміни", "Краща масштабованість"], renderer),
        ],
        2,
      ),
    ],
    2,
  );

  doc.add(patterns);
  return doc.render();
}

async function main() {
  const { format, output } = {
    format: (process.argv[2] || "markdown") as RendererType,
    output: process.argv[3],
  };

  const logger = new RenderLoggerSubscriber();
  const summary = new SummaryCollector();
  const performance = new PerformanceSubscriber();

  RenderEventPublisher.subscribe(logger);
  RenderEventPublisher.subscribe(summary);
  RenderEventPublisher.subscribe(performance);

  await RenderEventPublisher.notify({
    type: "RenderStart",
    content: "Document rendering started",
  });

  const content = createDocument(format);
  const renderer = RendererFactory.create(format);
  const result = renderer.wrapDocument(content);

  await RenderEventPublisher.notify({
    type: "RenderComplete",
    content: "Document rendering completed",
  });

  output ? writeFileSync(output, result) : console.log(result);
}

main();
