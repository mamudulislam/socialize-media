import { create } from 'zustand';
import { mockNotifications } from '../data/notifications';
import { AppNotification } from '../types/notification';

type NotificationState = {
  items: AppNotification[];
  markAllRead: () => void;
};

export const useNotificationStore = create<NotificationState>((set) => ({
  items: mockNotifications,
  markAllRead: () => set((state) => ({ items: state.items.map((n) => ({ ...n, read: true })) })),
}));
