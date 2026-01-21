// Text chunks for streaming simulation
const textChunks = [
    // Technical explanation text
    "Виртуализация ",
    "— это ",
    "мощная ",
    "техника ",
    "оптимизации, ",
    "которая ",
    "позволяет ",
    "рендерить ",
    "только ",
    "видимые ",
    "элементы ",
    "списка. ",
    "\n\n",
    "**Основные преимущества:**\n",
    "- Снижение ",
    "нагрузки ",
    "на DOM\n",
    "- Улучшение ",
    "производительности\n",
    "- Экономия ",
    "памяти\n",
    "\n",
    "Рассмотрим ",
    "пример ",
    "реализации:\n\n",
    "```typescript\n",
    "import { ",
    "useVirtualizer ",
    "} from ",
    "'@tanstack/",
    "react-virtual';\n\n",
    "function ",
    "VirtualList",
    "({ items }:",
    " Props) {\n",
    "  const ",
    "parentRef = ",
    "useRef<",
    "HTMLDivElement",
    ">(null);\n\n",
    "  const ",
    "virtualizer = ",
    "useVirtualizer",
    "({\n",
    "    count: ",
    "items.length,\n",
    "    getScrollElement:",
    " () => ",
    "parentRef.",
    "current,\n",
    "    estimateSize:",
    " () => 50,\n",
    "    overscan: 5,\n",
    "  });\n\n",
    "  return (\n",
    "    <div ",
    "ref={parentRef} ",
    "className=",
    "\"overflow-auto",
    " h-full\">\n",
    "      <div ",
    "style={{ ",
    "height: ",
    "virtualizer.",
    "getTotalSize() ",
    "}}>\n",
    "        {virtualizer",
    ".getVirtualItems()",
    ".map((row) => (\n",
    "          <div ",
    "key={row.key} ",
    "style={{\n",
    "            position:",
    " 'absolute',\n",
    "            top: 0,\n",
    "            transform:",
    " `translateY",
    "(${row.start}px)`,\n",
    "          }}>\n",
    "            {items",
    "[row.index]}\n",
    "          </div>\n",
    "        ))}\n",
    "      </div>\n",
    "    </div>\n",
    "  );\n",
    "}\n",
    "```\n\n",
    "Этот подход ",
    "особенно ",
    "эффективен ",
    "для списков ",
    "с тысячами ",
    "элементов. ",
    "При скролле ",
    "компонент ",
    "динамически ",
    "создаёт ",
    "и удаляет ",
    "DOM-узлы, ",
    "поддерживая ",
    "минимальное ",
    "количество ",
    "элементов ",
    "в дереве.\n\n",
    "**Ключевые ",
    "параметры:**\n\n",
    "| Параметр | Описание |\n",
    "|----------|----------|\n",
    "| `count` | Общее количество элементов |\n",
    "| `estimateSize` | Примерная высота элемента |\n",
    "| `overscan` | Количество элементов вне viewport |\n",
    "\n\n",
    "Для достижения ",
    "максимальной ",
    "производительности ",
    "рекомендуется ",
    "также использовать ",
    "`React.memo()` ",
    "для мемоизации ",
    "элементов списка ",
    "и `useCallback()` ",
    "для обработчиков событий.\n\n",
    "```javascript\n",
    "const MemoizedItem ",
    "= React.memo(",
    "({ data }) => {\n",
    "  return (\n",
    "    <div className",
    "=\"item\">\n",
    "      <h3>{data.title}</h3>\n",
    "      <p>{data.description}</p>\n",
    "    </div>\n",
    "  );\n",
    "});\n",
    "```\n\n",
    "Дополнительно ",
    "стоит рассмотреть ",
    "использование ",
    "Web Workers ",
    "для тяжёлых вычислений, ",
    "чтобы не блокировать ",
    "основной поток.\n\n",
    "**Заключение:**\n\n",
    "Виртуализация — ",
    "это must-have ",
    "для любого ",
    "приложения, ",
    "работающего ",
    "с большими ",
    "объёмами данных. ",
    "Правильная ",
    "реализация ",
    "позволяет ",
    "достичь 60 FPS ",
    "даже при работе ",
    "с миллионами записей.\n\n",
    "Не забывайте ",
    "профилировать ",
    "ваше приложение ",
    "с помощью ",
    "React DevTools ",
    "и Chrome ",
    "Performance panel ",
    "для выявления ",
    "узких мест ",
    "производительности. ",
];

// Extended word list for generating 10,000 words
const loremWords = [
    "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
    "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
    "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud",
    "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo",
    "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate",
    "velit", "esse", "cillum", "fugiat", "nulla", "pariatur", "excepteur", "sint",
    "occaecat", "cupidatat", "non", "proident", "sunt", "culpa", "qui", "officia",
    "deserunt", "mollit", "anim", "id", "est", "laborum", "perspiciatis", "unde",
    "omnis", "iste", "natus", "error", "voluptatem", "accusantium", "doloremque",
    "laudantium", "totam", "rem", "aperiam", "eaque", "ipsa", "quae", "ab", "illo",
    "inventore", "veritatis", "quasi", "architecto", "beatae", "vitae", "dicta",
    "explicabo", "nemo", "ipsam", "quia", "voluptas", "aspernatur", "aut", "odit",
];

const codePatterns = [
    "const ", "let ", "function ", "return ", "if (", ") {", "} else {", "}",
    "async ", "await ", ".then(", ".catch(", "console.log(", ");", "=> ",
    "import ", "from ", "export ", "default ", "class ", "extends ", "constructor(",
    "this.", "super(", "new ", "typeof ", "instanceof ", "null", "undefined",
    "true", "false", "try {", "catch (", "finally {", "throw ", "Promise.",
];

export interface GeneratorConfig {
    targetWords: number;
    chunkIntervalMs: number;
    includeCode: boolean;
    includeMarkdown: boolean;
}

export const defaultConfig: GeneratorConfig = {
    targetWords: 10000,
    chunkIntervalMs: 15,
    includeCode: true,
    includeMarkdown: true,
};

export function* createChunkGenerator(config: GeneratorConfig = defaultConfig): Generator<string, void, unknown> {
    let wordCount = 0;
    let chunkIndex = 0;

    // First yield structured content
    while (chunkIndex < textChunks.length && wordCount < config.targetWords / 3) {
        const chunk = textChunks[chunkIndex];
        wordCount += chunk.split(/\s+/).filter(Boolean).length;
        yield chunk;
        chunkIndex++;
    }

    // Then generate random content to reach target
    let sentenceLength = 0;
    let paragraphLength = 0;
    let inCodeBlock = false;

    while (wordCount < config.targetWords) {
        // Decide what to generate
        const rand = Math.random();

        if (!inCodeBlock && rand < 0.02 && config.includeCode) {
            // Start a code block
            yield "\n\n```javascript\n";
            inCodeBlock = true;
            continue;
        }

        if (inCodeBlock) {
            if (paragraphLength > 10 || Math.random() < 0.1) {
                yield "\n```\n\n";
                inCodeBlock = false;
                paragraphLength = 0;
                continue;
            }

            // Generate code-like content
            const codeWord = codePatterns[Math.floor(Math.random() * codePatterns.length)];
            yield codeWord;
            paragraphLength++;
            wordCount++;
            continue;
        }

        // Generate text content
        const word = loremWords[Math.floor(Math.random() * loremWords.length)];

        if (sentenceLength === 0) {
            // Capitalize first letter of sentence
            yield word.charAt(0).toUpperCase() + word.slice(1) + " ";
        } else {
            yield word + " ";
        }

        wordCount++;
        sentenceLength++;
        paragraphLength++;

        // End sentence
        if (sentenceLength > 8 && Math.random() < 0.3) {
            yield ". ";
            sentenceLength = 0;

            // Maybe start a new paragraph
            if (paragraphLength > 40 && Math.random() < 0.4) {
                yield "\n\n";
                paragraphLength = 0;

                // Maybe add markdown formatting
                if (config.includeMarkdown && Math.random() < 0.2) {
                    const formats = ["**", ""];
                    yield formats[Math.floor(Math.random() * formats.length)];
                }
            }
        }
    }

    // Close any open code block
    if (inCodeBlock) {
        yield "\n```\n";
    }

    yield "\n\n**Генерация завершена.** ";
    yield `Сгенерировано примерно ${wordCount} слов.`;
}

export class StreamingGenerator {
    private generator: Generator<string, void, unknown> | null = null;
    private intervalId: number | null = null;
    private rafId: number | null = null;
    private buffer: string = '';
    private isRunning: boolean = false;
    private onChunk: (chunk: string) => void;
    private onComplete: () => void;
    private config: GeneratorConfig;

    constructor(
        onChunk: (chunk: string) => void,
        onComplete: () => void,
        config: GeneratorConfig = defaultConfig
    ) {
        this.onChunk = onChunk;
        this.onComplete = onComplete;
        this.config = config;
    }

    start(): void {
        if (this.isRunning) return;

        this.isRunning = true;
        this.generator = createChunkGenerator(this.config);
        this.buffer = '';

        // Generate chunks at high frequency
        this.intervalId = window.setInterval(() => {
            if (!this.generator || !this.isRunning) return;

            const result = this.generator.next();
            if (result.done) {
                this.stop();
                return;
            }

            this.buffer += result.value;
        }, this.config.chunkIntervalMs);

        // Flush buffer on animation frame for smooth UI
        const flushBuffer = () => {
            if (!this.isRunning) return;

            if (this.buffer) {
                this.onChunk(this.buffer);
                this.buffer = '';
            }

            this.rafId = requestAnimationFrame(flushBuffer);
        };

        this.rafId = requestAnimationFrame(flushBuffer);
    }

    stop(): void {
        this.isRunning = false;

        if (this.intervalId !== null) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }

        if (this.rafId !== null) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }

        // Flush remaining buffer
        if (this.buffer) {
            this.onChunk(this.buffer);
            this.buffer = '';
        }

        this.generator = null;
        this.onComplete();
    }

    isActive(): boolean {
        return this.isRunning;
    }
}
