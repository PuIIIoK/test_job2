import { memo, useCallback, useRef, useEffect, useState } from 'react';
import { useChatStore, selectIsGenerating } from '../../store/chatStore';
import { StreamingGenerator, defaultConfig } from '../../utils/textGenerator';

interface GenerateButtonProps {
    wordCount?: number;
}

const GenerateButton = memo(({ wordCount = 10000 }: GenerateButtonProps) => {
    const isGenerating = useChatStore(selectIsGenerating);
    const addMessage = useChatStore((state) => state.addMessage);
    const appendToMessage = useChatStore((state) => state.appendToMessage);
    const startGeneration = useChatStore((state) => state.startGeneration);
    const stopGeneration = useChatStore((state) => state.stopGeneration);

    const generatorRef = useRef<StreamingGenerator | null>(null);
    const [progress, setProgress] = useState(0);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (generatorRef.current) {
                generatorRef.current.stop();
            }
        };
    }, []);

    const handleStart = useCallback(() => {
        // Create a new assistant message
        const messageId = addMessage('assistant', '');
        startGeneration(messageId);
        setProgress(0);

        let charCount = 0;
        const estimatedChars = wordCount * 6; // Average 6 chars per word

        // Create and start the generator
        generatorRef.current = new StreamingGenerator(
            (chunk) => {
                appendToMessage(messageId, chunk);
                charCount += chunk.length;
                setProgress(Math.min(100, (charCount / estimatedChars) * 100));
            },
            () => {
                stopGeneration();
                setProgress(100);
                generatorRef.current = null;
            },
            {
                ...defaultConfig,
                targetWords: wordCount,
                chunkIntervalMs: 15, // 15ms between chunks
            }
        );

        generatorRef.current.start();
    }, [addMessage, appendToMessage, startGeneration, stopGeneration, wordCount]);

    const handleStop = useCallback(() => {
        if (generatorRef.current) {
            generatorRef.current.stop();
            generatorRef.current = null;
        }
        stopGeneration();
    }, [stopGeneration]);

    if (isGenerating) {
        return (
            <div className="flex items-center gap-3">
                {/* Progress bar */}
                <div className="flex-1 h-2 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-[var(--color-accent)] to-purple-500 transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {/* Stop button */}
                <button
                    onClick={handleStop}
                    className="
            flex items-center gap-2 px-4 py-2.5
            bg-[var(--color-danger)] hover:bg-red-600
            text-white font-medium rounded-xl
            shadow-lg shadow-red-500/20
            transition-all hover:scale-105
          "
                >
                    <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <rect x="6" y="6" width="12" height="12" rx="1" />
                    </svg>
                    <span>Stop</span>
                </button>
            </div>
        );
    }

    return (
        <button
            onClick={handleStart}
            className="
        flex items-center gap-2 px-6 py-2.5
        bg-gradient-to-r from-[var(--color-accent)] to-purple-600
        hover:from-blue-600 hover:to-purple-700
        text-white font-medium rounded-xl
        shadow-lg shadow-blue-500/20
        transition-all hover:scale-105
      "
        >
            <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                />
            </svg>
            <span>Generate {(wordCount / 1000).toFixed(0)}K Words</span>
        </button>
    );
});

GenerateButton.displayName = 'GenerateButton';

export default GenerateButton;
