import React, { memo } from 'react';
import type { Message } from '../../types/chat';
import MarkdownRenderer from './MarkdownRenderer';

interface MessageItemProps {
    message: Message;
    style?: React.CSSProperties;
}

const MessageItem = memo(({ message, style }: MessageItemProps) => {
    const isUser = message.role === 'user';

    return (
        <div
            style={style}
            className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}
        >
            <div
                className={`
          max-w-[85%] px-4 py-3 rounded-2xl
          ${isUser
                        ? 'bg-[var(--color-bg-message-user)] text-white rounded-br-md'
                        : 'bg-[var(--color-bg-message-ai)] border border-[var(--color-border)] rounded-bl-md'
                    }
        `}
            >
                {/* Avatar and role indicator */}
                <div className="flex items-center gap-2 mb-2">
                    <div
                        className={`
              w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium
              ${isUser
                                ? 'bg-blue-700 text-white'
                                : 'bg-gradient-to-br from-purple-500 to-pink-500 text-white'
                            }
            `}
                    >
                        {isUser ? 'U' : 'AI'}
                    </div>
                    <span className="text-xs text-[var(--color-text-muted)]">
                        {isUser ? 'You' : 'Assistant'}
                    </span>
                    {message.isStreaming && (
                        <span className="text-xs text-[var(--color-accent)] animate-pulse">
                            typing...
                        </span>
                    )}
                </div>

                {/* Message content */}
                <div className="text-sm leading-relaxed">
                    {isUser ? (
                        <p className="whitespace-pre-wrap">{message.content}</p>
                    ) : (
                        <MarkdownRenderer
                            content={message.content}
                            isStreaming={message.isStreaming}
                        />
                    )}
                </div>

                {/* Timestamp */}
                <div className="mt-2 text-right">
                    <span className="text-xs text-[var(--color-text-muted)]">
                        {new Date(message.timestamp).toLocaleTimeString('ru-RU', {
                            hour: '2-digit',
                            minute: '2-digit',
                        })}
                    </span>
                </div>
            </div>
        </div>
    );
});

MessageItem.displayName = 'MessageItem';

export default MessageItem;
