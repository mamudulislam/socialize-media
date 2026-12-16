import { Post } from '../types/post';
import { mockUsers } from './users';

export const mockPosts: Post[] = [
  {
    id: 'p1',
    user: mockUsers[0],
    image: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200&h=1500&fit=crop',
    caption: 'Slow mornings and soft light. #design #calm',
    likes: 1243,
    comments: [
      {
        id: 'c1',
        user: mockUsers[1],
        text: 'This composition is beautiful.',
        createdAt: '2h',
        likes: 12,
      },
    ],
    isLiked: false,
    isBookmarked: false,
    createdAt: '3h',
    location: 'Lisbon, PT',
  },
  {
    id: 'p2',
    user: mockUsers[2],
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&h=1500&fit=crop',
    caption: 'Chasing neon after rain. #nightwalk',
    likes: 982,
    comments: [],
    isLiked: true,
    isBookmarked: true,
    createdAt: '6h',
    location: 'Tokyo, JP',
  },
];
