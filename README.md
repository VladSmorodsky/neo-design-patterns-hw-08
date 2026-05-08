# Document Generation System with Observer Pattern

Система генерації документів, яка використовує патерни **Composite**, **Bridge** та **Observer** для гнучкої роботи з різними форматами.

## Реалізація патерну Observer

### Архітектура

Патерн Observer реалізовано через наступні компоненти:

1. **RenderEventPublisher** - Subject (Publisher)
   - Зберігає колекцію підписників
   - Надає методи `subscribe()` та `unsubscribe()`
   - Викликає `notify()` для повідомлення всіх підписників про події

2. **RenderEventSubscriber** - інтерфейс Observer
   - Визначає метод `update(context: RenderContext)`
   - Всі підписники реалізують цей інтерфейс

3. **RenderContext** - об'єкт події
   - Містить тип події (`type`), вміст (`content`) та додаткові дані
   - Типи подій: `RenderStart`, `Section`, `Paragraph`, `List`, `RenderComplete`

### Структура класів

```
RenderEventPublisher (Subject)
    ├── subscribe(subscriber)
    ├── unsubscribe(subscriber)
    └── notify(context)
         ↓
RenderEventSubscriber (Observer Interface)
    └── update(context)
         ↑
         ├── RenderLoggerSubscriber
         ├── SummaryCollector
         └── PerformanceSubscriber
```

### Потік подій

1. `RenderStart` - початок генерації документу
2. `Paragraph`, `Section`, `List` - рендеринг кожного елемента
3. `RenderComplete` - завершення генерації

## Існуючі підписники

### 1. RenderLoggerSubscriber
Логує кожен відрендерений елемент:
```typescript
[Log] Rendered Paragraph (44 chars)
[Log] Rendered Section (Composite, level 2)
```

### 2. SummaryCollector
Підраховує кількість елементів і виводить підсумок:
```typescript
[Summary] Rendered 4 sections, 3 paragraphs, 2 lists
```

### 3. PerformanceSubscriber
Заміряє загальний час генерації документу:
```typescript
[Performance] Total render time: 1ms
```

## Приклад виклику

```typescript
import { RenderEventPublisher } from "./RenderEventPublisher";
import { RenderLoggerSubscriber } from "./subscribers/RenderLoggerSubscriber";
import { SummaryCollector } from "./subscribers/SummaryCollector";
import { PerformanceSubscriber } from "./subscribers/PerformanceSubscriber";

// Створення підписників
const logger = new RenderLoggerSubscriber();
const summary = new SummaryCollector();
const performance = new PerformanceSubscriber();

// Підписка на події
RenderEventPublisher.subscribe(logger);
RenderEventPublisher.subscribe(summary);
RenderEventPublisher.subscribe(performance);

// Генерація документу
await RenderEventPublisher.notify({
  type: "RenderStart",
  content: "Document rendering started",
});

const content = createDocument(format);

await RenderEventPublisher.notify({
  type: "RenderComplete",
  content: "Document rendering completed",
});
```

## Приклад виводу

```bash
npm start
```

**Вивід:**
```
[Log] Rendered RenderStart (Document rendering started)
[Log] Rendered Paragraph (44 chars)
[Log] Rendered Paragraph (53 chars)
[Log] Rendered List (3 items)
[Log] Rendered Section (Composite , level 2)
[Log] Rendered Paragraph (34 chars)
[Log] Rendered List (2 items)
[Log] Rendered Section (Bridge , level 2)
[Log] Rendered Section (Основні патерни , level 2)
[Log] Rendered Section (Структурні патерни , level 1)
[Log] Rendered RenderComplete (Document rendering completed)
[Summary] Rendered 4 sections, 3 paragraphs, 2 lists
[Performance] Total render time: 1ms
```

## Створення власного підписника

### Крок 1: Створіть клас підписника

Створіть новий файл у `src/subscribers/`, наприклад `WordCountSubscriber.ts`:

```typescript
import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";

export class WordCountSubscriber implements RenderEventSubscriber {
  private totalWords = 0;

  async update(context: RenderContext): Promise<void> {
    if (context.type === "Paragraph") {
      // Отримуємо кількість слів з контексту
      const words = context.content.split(' ').length;
      this.totalWords += words;
    } else if (context.type === "RenderComplete") {
      console.log(`[WordCount] Total words: ${this.totalWords}`);
      this.totalWords = 0; // Скидаємо для наступного рендерингу
    }
  }
}
```

### Крок 2: Підпишіть новий підписник

У `src/main.ts` додайте:

```typescript
import { WordCountSubscriber } from "./subscribers/WordCountSubscriber";

// У функції main()
const wordCount = new WordCountSubscriber();
RenderEventPublisher.subscribe(wordCount);
```

### Крок 3: Запустіть програму

```bash
npm start
```

Тепер ви побачите додатковий вивід від вашого підписника:
```
[WordCount] Total words: 42
```

## Переваги патерну Observer

1. **Слабке зв'язування** - підписники не знають один про одного
2. **Розширюваність** - легко додавати нові підписники без зміни існуючого коду
3. **Динамічна підписка** - можна додавати/видаляти підписників під час виконання
4. **Множинні підписники** - кілька підписників можуть реагувати на одну подію

## Використання

### Запуск з Markdown (за замовчуванням)
```bash
npm start
```

### Запуск з HTML
```bash
npm start html
```

### Збереження у файл
```bash
npm start markdown output.md
npm start html output.html
```
