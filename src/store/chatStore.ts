import { create } from 'zustand';
import type { ChatState, Message } from '../types/chat';
import { generateMockHistory } from '../utils/mockData';

const generateId = (): string => {
    return `msg_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
};

export const useChatStore = create<ChatState>((set, get) => ({
    messages: [],
    isGenerating: false,
    currentStreamingId: null,
    autoScrollEnabled: true,

    addMessage: (role, content) => {
        const id = generateId();
        const newMessage: Message = {
            id,
            role,
            content,
            timestamp: Date.now(),
            isStreaming: false,
        };

        set((state) => ({
            messages: [...state.messages, newMessage],
        }));

        return id;
    },

    appendToMessage: (id, chunk) => {
        set((state) => ({
            messages: state.messages.map((msg) =>
                msg.id === id
                    ? { ...msg, content: msg.content + chunk }
                    : msg
            ),
        }));
    },

    updateMessage: (id, content) => {
        set((state) => ({
            messages: state.messages.map((msg) =>
                msg.id === id ? { ...msg, content } : msg
            ),
        }));
    },

    setMessageStreaming: (id, isStreaming) => {
        set((state) => ({
            messages: state.messages.map((msg) =>
                msg.id === id ? { ...msg, isStreaming } : msg
            ),
        }));
    },

    startGeneration: (messageId) => {
        set({
            isGenerating: true,
            currentStreamingId: messageId,
            autoScrollEnabled: true,
        });
        get().setMessageStreaming(messageId, true);
    },

    stopGeneration: () => {
        const { currentStreamingId, setMessageStreaming } = get();
        if (currentStreamingId) {
            setMessageStreaming(currentStreamingId, false);
        }
        set({
            isGenerating: false,
            currentStreamingId: null,
        });
    },

    setAutoScrollEnabled: (enabled) => {
        set({ autoScrollEnabled: enabled });
    },

    clearMessages: () => {
        set({
            messages: [],
            isGenerating: false,
            currentStreamingId: null,
        });
    },

    loadMockHistory: () => {
        const mockMessages = generateMockHistory(50);
        set({ messages: mockMessages });
    },
}));

// Selectors for optimized re-renders
export const selectMessages = (state: ChatState) => state.messages;
export const selectIsGenerating = (state: ChatState) => state.isGenerating;
export const selectAutoScrollEnabled = (state: ChatState) => state.autoScrollEnabled;
export const selectCurrentStreamingId = (state: ChatState) => state.currentStreamingId;
