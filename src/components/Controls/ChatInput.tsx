import { useState, useCallback, useRef, memo } from 'react';

interface ChatInputProps {
    onSend: (message: string) => void;
    disabled?: boolean;
}

const ChatInput = memo(({ onSend, disabled = false }: ChatInputProps) => {
    const [value, setValue] = useState('');
    const inputRef = useRef<HTMLTextAreaElement>(null);

    const handleSubmit = useCallback(() => {
        const trimmed = value.trim();
        if (trimmed && !disabled) {
            onSend(trimmed);
            setValue('');
            inputRef.current?.focus();
        }
    }, [value, disabled, onSend]);

    const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    }, [handleSubmit]);

    return (
        <div className="relative">
            <textarea
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message... (Press Enter to send)"
                disabled={disabled}
                rows={1}
                className="
          w-full px-4 py-3 pr-12
          bg-[var(--color-bg-tertiary)] 
          border border-[var(--color-border)]
          rounded-xl
          text-[var(--color-text-primary)]
          placeholder:text-[var(--color-text-muted)]
          focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent
          disabled:opacity-50 disabled:cursor-not-allowed
          resize-none
          transition-all
        "
                style={{ minHeight: '48px', maxHeight: '120px' }}
            />

            <button
                onClick={handleSubmit}
                disabled={disabled || !value.trim()}
                className="
          absolute right-2 top-1/2 -translate-y-1/2
          w-8 h-8 rounded-lg
          bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)]
          disabled:bg-[var(--color-bg-secondary)] disabled:cursor-not-allowed
          flex items-center justify-center
          transition-all
        "
            >
                <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                </svg>
            </button>
        </div>
    );
});

ChatInput.displayName = 'ChatInput';

export default ChatInput;
