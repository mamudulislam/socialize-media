export type NotificationType = 'like' | 'comment' | 'follow' | 'mention';

export interface AppNotification {
  id: string;
  type: NotificationType;
  user: {
    id: string;
    name: string;
    avatar: string;
  };
  text: string;
  createdAt: string;
  read?: boolean;
  postImage?: string;
}
