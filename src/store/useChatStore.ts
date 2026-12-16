import { create } from 'zustand';
import { mockConversations } from '../data/chats';
import { Conversation, Message } from '../types/chat';

type ChatState = {
  conversations: Conversation[];
  sendMessage: (conversationId: string, text: string) => void;
};

export const useChatStore = create<ChatState>((set) => ({
  conversations: mockConversations,
  sendMessage: (conversationId, text) =>
    set((state) => ({
      conversations: state.conversations.map((c) => {
        if (c.id !== conversationId) return c;
        const msg: Message = {
          id: `m_${Date.now()}`,
          senderId: 'me',
          text,
          createdAt: 'now',
          isRead: false,
        };
        return {
          ...c,
          messages: [...c.messages, msg],
          lastMessage: text,
          lastMessageAt: 'now',
        };
      }),
    })),
}));
