import { useCallback, memo, useState } from 'react';
import { useChatStore, selectIsGenerating } from '../../store/chatStore';
import MessageList from './MessageList';
import ChatInput from '../Controls/ChatInput';
import GenerateButton from '../Controls/GenerateButton';

const ChatContainer = memo(() => {
    const isGenerating = useChatStore(selectIsGenerating);
    const addMessage = useChatStore((state) => state.addMessage);
    const loadMockHistory = useChatStore((state) => state.loadMockHistory);
    const clearMessages = useChatStore((state) => state.clearMessages);
    const messagesCount = useChatStore((state) => state.messages.length);

    const [wordCount, setWordCount] = useState(10000);

    const handleSendMessage = useCallback((content: string) => {
        addMessage('user', content);
    }, [addMessage]);

    return (
        <div className="flex flex-col h-screen max-h-screen bg-[var(--color-bg-primary)]">
            {/* Header */}
            <header className="flex-shrink-0 px-6 py-4 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-accent)] to-purple-600 flex items-center justify-center">
                            <svg
                                className="w-6 h-6 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                                />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-lg font-semibold text-[var(--color-text-primary)]">
                                AI Chat Interface
                            </h1>
                            <p className="text-xs text-[var(--color-text-muted)]">
                                High-Performance Streaming Demo · {messagesCount} messages
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Status indicator */}
                        {isGenerating && (
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-[var(--color-bg-tertiary)] rounded-full">
                                <div className="w-2 h-2 bg-[var(--color-success)] rounded-full animate-pulse" />
                                <span className="text-xs text-[var(--color-text-secondary)]">
                                    Streaming...
                                </span>
                            </div>
                        )}

                        {/* Load mock history button */}
                        <button
                            onClick={loadMockHistory}
                            disabled={isGenerating}
                            className="
                px-3 py-1.5 text-sm
                bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border)]
                text-[var(--color-text-secondary)]
                rounded-lg transition-colors
                disabled:opacity-50 disabled:cursor-not-allowed
              "
                        >
                            Load 50+ Messages
                        </button>

                        {/* Clear button */}
                        <button
                            onClick={clearMessages}
                            disabled={isGenerating}
                            className="
                px-3 py-1.5 text-sm
                bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-border)]
                text-[var(--color-text-secondary)]
                rounded-lg transition-colors
                disabled:opacity-50 disabled:cursor-not-allowed
              "
                        >
                            Clear
                        </button>
                    </div>
                </div>
            </header>

            {/* Message List - takes remaining space */}
            <MessageList />

            {/* Footer with controls */}
            <footer className="flex-shrink-0 px-6 py-4 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                <div className="flex flex-col gap-3">
                    {/* Word count selector */}
                    <div className="flex items-center gap-4">
                        <label className="text-sm text-[var(--color-text-muted)]">
                            Words to generate:
                        </label>
                        <div className="flex gap-2">
                            {[1000, 5000, 10000, 20000].map((count) => (
                                <button
                                    key={count}
                                    onClick={() => setWordCount(count)}
                                    disabled={isGenerating}
                                    className={`
                    px-3 py-1 text-sm rounded-lg transition-all
                    ${wordCount === count
                                            ? 'bg-[var(--color-accent)] text-white'
                                            : 'bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)]'
                                        }
                    disabled:opacity-50 disabled:cursor-not-allowed
                  `}
                                >
                                    {(count / 1000).toFixed(0)}K
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Input and generate button row */}
                    <div className="flex items-center gap-3">
                        <div className="flex-1">
                            <ChatInput
                                onSend={handleSendMessage}
                                disabled={isGenerating}
                            />
                        </div>
                        <GenerateButton wordCount={wordCount} />
                    </div>
                </div>
            </footer>
        </div>
    );
});

ChatContainer.displayName = 'ChatContainer';

export default ChatContainer;
