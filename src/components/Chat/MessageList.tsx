import { useRef, useEffect, useCallback, memo } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { useChatStore, selectMessages, selectAutoScrollEnabled, selectIsGenerating } from '../../store/chatStore';
import MessageItem from './MessageItem';

const MessageList = memo(() => {
    const messages = useChatStore(selectMessages);
    const autoScrollEnabled = useChatStore(selectAutoScrollEnabled);
    const isGenerating = useChatStore(selectIsGenerating);
    const setAutoScrollEnabled = useChatStore((state) => state.setAutoScrollEnabled);

    const parentRef = useRef<HTMLDivElement>(null);
    const lastScrollTop = useRef(0);
    const isUserScrolling = useRef(false);

    // Configure virtualizer with dynamic sizing
    const virtualizer = useVirtualizer({
        count: messages.length,
        getScrollElement: () => parentRef.current,
        estimateSize: useCallback(() => 150, []), // Estimated height per message
        overscan: 5, // Render 5 extra items above/below viewport
        paddingStart: 16,
        paddingEnd: 16,
    });

    // Handle scroll events to detect user scrolling
    useEffect(() => {
        const scrollElement = parentRef.current;
        if (!scrollElement) return;

        const handleScroll = () => {
            const currentScrollTop = scrollElement.scrollTop;
            const maxScrollTop = scrollElement.scrollHeight - scrollElement.clientHeight;
            const isNearBottom = maxScrollTop - currentScrollTop < 100;

            // Detect if user is scrolling up
            if (currentScrollTop < lastScrollTop.current - 10) {
                isUserScrolling.current = true;
                setAutoScrollEnabled(false);
            }

            // Re-enable auto-scroll if user scrolls to bottom
            if (isNearBottom && isUserScrolling.current) {
                isUserScrolling.current = false;
                setAutoScrollEnabled(true);
            }

            lastScrollTop.current = currentScrollTop;
        };

        scrollElement.addEventListener('scroll', handleScroll, { passive: true });
        return () => scrollElement.removeEventListener('scroll', handleScroll);
    }, [setAutoScrollEnabled]);

    // Auto-scroll to bottom during generation
    useEffect(() => {
        if (!autoScrollEnabled || !isGenerating) return;

        const scrollElement = parentRef.current;
        if (!scrollElement) return;

        // Use RAF for smooth scrolling
        const scrollToBottom = () => {
            scrollElement.scrollTop = scrollElement.scrollHeight;
        };

        const rafId = requestAnimationFrame(scrollToBottom);
        return () => cancelAnimationFrame(rafId);
    }, [messages, autoScrollEnabled, isGenerating]);

    // Initial scroll to bottom when messages load
    useEffect(() => {
        if (messages.length > 0 && !isGenerating) {
            const scrollElement = parentRef.current;
            if (scrollElement) {
                scrollElement.scrollTop = scrollElement.scrollHeight;
            }
        }
    }, [messages.length === 0]); // Only on initial load

    const virtualItems = virtualizer.getVirtualItems();

    return (
        <div className="relative flex-1 flex flex-col">
            {/* Scroll to bottom button */}
            {!autoScrollEnabled && isGenerating && (
                <button
                    onClick={() => {
                        setAutoScrollEnabled(true);
                        isUserScrolling.current = false;
                        if (parentRef.current) {
                            parentRef.current.scrollTop = parentRef.current.scrollHeight;
                        }
                    }}
                    className="
            absolute bottom-4 right-4 z-10
            bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)]
            text-white px-4 py-2 rounded-full shadow-lg
            flex items-center gap-2 transition-all
            animate-bounce
          "
                >
                    <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                    </svg>
                    <span className="text-sm font-medium">Scroll to bottom</span>
                </button>
            )}

            {/* Virtualized message list */}
            <div
                ref={parentRef}
                className="flex-1 overflow-auto px-4"
                style={{ contain: 'strict' }}
            >
                <div
                    style={{
                        height: `${virtualizer.getTotalSize()}px`,
                        width: '100%',
                        position: 'relative',
                    }}
                >
                    {virtualItems.map((virtualRow) => {
                        const message = messages[virtualRow.index];
                        return (
                            <div
                                key={virtualRow.key}
                                data-index={virtualRow.index}
                                ref={virtualizer.measureElement}
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    transform: `translateY(${virtualRow.start}px)`,
                                }}
                                className="py-2"
                            >
                                <MessageItem message={message} />
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Empty state */}
            {messages.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-[var(--color-text-muted)]">
                        <div className="text-6xl mb-4">💬</div>
                        <p className="text-lg">No messages yet</p>
                        <p className="text-sm">Click "Generate" to start streaming</p>
                    </div>
                </div>
            )}
        </div>
    );
});

MessageList.displayName = 'MessageList';

export default MessageList;
