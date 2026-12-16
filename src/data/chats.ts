import { Conversation } from '../types/chat';
import { mockUsers } from './users';

export const mockConversations: Conversation[] = [
  {
    id: 'ch1',
    user: { id: mockUsers[1].id, name: mockUsers[1].name, avatar: mockUsers[1].avatar, isOnline: true },
    lastMessage: 'Let’s ship the new UI flow today.',
    lastMessageAt: '09:41',
    unreadCount: 2,
    messages: [
      { id: 'm1', senderId: 'u2', text: 'Morning! Ready for review?', createdAt: '09:30', isRead: true },
      { id: 'm2', senderId: 'me', text: 'Yes, pushing updates now.', createdAt: '09:35', isRead: true },
      { id: 'm3', senderId: 'u2', text: 'Let’s ship the new UI flow today.', createdAt: '09:41', isRead: false },
    ],
  },
  {
    id: 'ch2',
    user: { id: mockUsers[2].id, name: mockUsers[2].name, avatar: mockUsers[2].avatar, isOnline: false },
    lastMessage: 'Loved your latest post!',
    lastMessageAt: 'Yesterday',
    unreadCount: 0,
    messages: [
      { id: 'm1', senderId: 'u3', text: 'Loved your latest post!', createdAt: 'Yesterday', isRead: true },
    ],
  },
];
