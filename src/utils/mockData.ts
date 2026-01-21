import type { Message } from '../types/chat';

const loremParagraphs = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
    "Sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
    "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore.",
];

const codeSnippets = [
    `\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

function createUser(data: Partial<User>): User {
  return {
    id: crypto.randomUUID(),
    name: data.name ?? 'Anonymous',
    email: data.email ?? '',
    createdAt: new Date(),
  };
}
\`\`\``,
    `\`\`\`javascript
const fetchData = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Network error');
    return await response.json();
  } catch (error) {
    console.error('Fetch failed:', error);
    return null;
  }
};
\`\`\``,
    `\`\`\`python
def fibonacci(n: int) -> list[int]:
    """Generate Fibonacci sequence up to n numbers."""
    if n <= 0:
        return []
    elif n == 1:
        return [0]
    
    sequence = [0, 1]
    while len(sequence) < n:
        sequence.append(sequence[-1] + sequence[-2])
    return sequence

# Example usage
print(fibonacci(10))
\`\`\``,
    `\`\`\`rust
fn main() {
    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    
    println!("Sum of 1 to 10: {}", sum);
    
    let doubled: Vec<i32> = numbers
        .iter()
        .map(|x| x * 2)
        .collect();
    
    println!("Doubled: {:?}", doubled);
}
\`\`\``,
];

const userQuestions = [
    "Как работает виртуализация в React?",
    "Объясни, как оптимизировать рендеринг компонентов",
    "Напиши пример функции для работы с API",
    "Как использовать Zustand для управления состоянием?",
    "Покажи пример кода на TypeScript",
    "Что такое мемоизация и когда её использовать?",
    "Как работает useCallback?",
    "Напиши функцию сортировки массива",
    "Объясни принцип работы Virtual DOM",
    "Как оптимизировать производительность React приложения?",
];

const aiResponses = [
    "**Отличный вопрос!** Давай разберёмся подробнее.\n\n",
    "Конечно, с удовольствием объясню.\n\n",
    "Это интересная тема. Вот что нужно знать:\n\n",
    "Позволь мне показать на примере.\n\n",
    "**Краткий ответ:** это важная концепция в современной разработке.\n\n",
];

export function generateMockHistory(count: number): Message[] {
    const messages: Message[] = [];

    for (let i = 0; i < count; i++) {
        const isUser = i % 2 === 0;
        const timestamp = Date.now() - (count - i) * 60000;

        if (isUser) {
            messages.push({
                id: `mock_${i}`,
                role: 'user',
                content: userQuestions[i % userQuestions.length],
                timestamp,
                isStreaming: false,
            });
        } else {
            const response = aiResponses[i % aiResponses.length];
            const para1 = loremParagraphs[i % loremParagraphs.length];
            const para2 = loremParagraphs[(i + 1) % loremParagraphs.length];
            const code = codeSnippets[Math.floor(i / 2) % codeSnippets.length];

            messages.push({
                id: `mock_${i}`,
                role: 'assistant',
                content: `${response}${para1}\n\n${code}\n\n${para2}`,
                timestamp,
                isStreaming: false,
            });
        }
    }

    return messages;
}
