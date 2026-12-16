import { AppNotification } from '../types/notification';
import { mockUsers } from './users';

export const mockNotifications: AppNotification[] = [
  {
    id: 'n1',
    type: 'like',
    user: mockUsers[1],
    text: 'liked your photo.',
    createdAt: '5m',
    read: false,
    postImage: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=200&h=200&fit=crop',
  },
  {
    id: 'n2',
    type: 'follow',
    user: mockUsers[2],
    text: 'started following you.',
    createdAt: '1h',
    read: false,
  },
  {
    id: 'n3',
    type: 'comment',
    user: mockUsers[3],
    text: 'commented: “Clean work.”',
    createdAt: 'Yesterday',
    read: true,
    postImage: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=200&h=200&fit=crop',
  },
];
