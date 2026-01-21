export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: number;
    isStreaming?: boolean;
}

export interface ChatState {
    messages: Message[];
    isGenerating: boolean;
    currentStreamingId: string | null;
    autoScrollEnabled: boolean;

    // Actions
    addMessage: (role: 'user' | 'assistant', content: string) => string;
    appendToMessage: (id: string, chunk: string) => void;
    updateMessage: (id: string, content: string) => void;
    setMessageStreaming: (id: string, isStreaming: boolean) => void;
    startGeneration: (messageId: string) => void;
    stopGeneration: () => void;
    setAutoScrollEnabled: (enabled: boolean) => void;
    clearMessages: () => void;
    loadMockHistory: () => void;
}
