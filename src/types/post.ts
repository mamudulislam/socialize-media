import { User } from './user';

export interface Comment {
  id: string;
  user: User;
  text: string;
  createdAt: string;
  likes: number;
  isLiked?: boolean;
}

export interface Post {
  id: string;
  user: User;
  image?: string;
  video?: string;
  caption: string;
  likes: number;
  comments: Comment[];
  isLiked?: boolean;
  isBookmarked?: boolean;
  createdAt: string;
  location?: string;
}
