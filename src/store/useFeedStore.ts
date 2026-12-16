import { create } from 'zustand';
import { mockPosts } from '../data/posts';
import { Post, Comment } from '../types/post';
import { mockUsers } from '../data/users';

type FeedState = {
  posts: Post[];
  likePost: (postId: string) => void;
  toggleBookmark: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  addLocalPost: (post: Post) => void;
};

export const useFeedStore = create<FeedState>((set) => ({
  posts: mockPosts,
  likePost: (postId) =>
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === postId
          ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 }
          : p,
      ),
    })),
  toggleBookmark: (postId) =>
    set((state) => ({
      posts: state.posts.map((p) => (p.id === postId ? { ...p, isBookmarked: !p.isBookmarked } : p)),
    })),
  addComment: (postId, text) =>
    set((state) => ({
      posts: state.posts.map((p) => {
        if (p.id !== postId) return p;
        const newComment: Comment = {
          id: `c_${Date.now()}`,
          user: mockUsers[1],
          text,
          createdAt: 'now',
          likes: 0,
          isLiked: false,
        };
        return { ...p, comments: [newComment, ...p.comments] };
      }),
    })),
  addLocalPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
}));
