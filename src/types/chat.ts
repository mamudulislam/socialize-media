export interface Message {
  id: string;
  senderId: string;
  text: string;
  createdAt: string;
  isRead?: boolean;
}

export interface Conversation {
  id: string;
  user: {
    id: string;
    name: string;
    avatar: string;
    isOnline?: boolean;
  };
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  messages: Message[];
}
