import React, { memo, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import type { Components } from 'react-markdown';

interface MarkdownRendererProps {
    content: string;
    isStreaming?: boolean;
}

// Memoized code block component
const CodeBlock = memo(({
    inline,
    className,
    children,
    ...props
}: {
    inline?: boolean;
    className?: string;
    children?: React.ReactNode;
}) => {
    const match = /language-(\w+)/.exec(className || '');
    const language = match ? match[1] : 'text';
    const codeString = String(children).replace(/\n$/, '');

    if (inline) {
        return (
            <code
                className="bg-[var(--color-bg-tertiary)] px-1.5 py-0.5 rounded text-sm font-mono"
                {...props}
            >
                {children}
            </code>
        );
    }

    return (
        <div className="relative group my-3">
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs text-[var(--color-text-muted)] bg-[var(--color-bg-tertiary)] px-2 py-1 rounded">
                    {language}
                </span>
            </div>
            <SyntaxHighlighter
                style={vscDarkPlus}
                language={language}
                PreTag="div"
                customStyle={{
                    margin: 0,
                    borderRadius: '8px',
                    fontSize: '0.875rem',
                    border: '1px solid var(--color-border)',
                }}
                {...props}
            >
                {codeString}
            </SyntaxHighlighter>
        </div>
    );
});

CodeBlock.displayName = 'CodeBlock';

// Memoized markdown components configuration
const createComponents = (): Components => ({
    code: CodeBlock as Components['code'],
    p: ({ children }) => <p className="my-2 leading-relaxed">{children}</p>,
    h1: ({ children }) => <h1 className="text-2xl font-bold mt-4 mb-2">{children}</h1>,
    h2: ({ children }) => <h2 className="text-xl font-bold mt-3 mb-2">{children}</h2>,
    h3: ({ children }) => <h3 className="text-lg font-semibold mt-2 mb-1">{children}</h3>,
    ul: ({ children }) => <ul className="list-disc pl-5 my-2 space-y-1">{children}</ul>,
    ol: ({ children }) => <ol className="list-decimal pl-5 my-2 space-y-1">{children}</ol>,
    li: ({ children }) => <li className="leading-relaxed">{children}</li>,
    blockquote: ({ children }) => (
        <blockquote className="border-l-3 border-[var(--color-accent)] pl-4 my-2 text-[var(--color-text-secondary)] italic">
            {children}
        </blockquote>
    ),
    a: ({ href, children }) => (
        <a
            href={href}
            className="text-[var(--color-accent)] hover:underline"
            target="_blank"
            rel="noopener noreferrer"
        >
            {children}
        </a>
    ),
    table: ({ children }) => (
        <div className="overflow-x-auto my-3">
            <table className="min-w-full border border-[var(--color-border)] rounded-lg overflow-hidden">
                {children}
            </table>
        </div>
    ),
    thead: ({ children }) => (
        <thead className="bg-[var(--color-bg-tertiary)]">{children}</thead>
    ),
    th: ({ children }) => (
        <th className="px-4 py-2 text-left font-semibold border-b border-[var(--color-border)]">
            {children}
        </th>
    ),
    td: ({ children }) => (
        <td className="px-4 py-2 border-b border-[var(--color-border)]">
            {children}
        </td>
    ),
    strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    hr: () => <hr className="my-4 border-[var(--color-border)]" />,
});

// The main memoized markdown renderer
const MarkdownRenderer = memo(({ content, isStreaming = false }: MarkdownRendererProps) => {
    const components = useMemo(() => createComponents(), []);

    return (
        <div className={`markdown-content ${isStreaming ? 'streaming-cursor' : ''}`}>
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={components}
            >
                {content}
            </ReactMarkdown>
        </div>
    );
});

MarkdownRenderer.displayName = 'MarkdownRenderer';

export default MarkdownRenderer;
