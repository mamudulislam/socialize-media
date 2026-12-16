import { Story } from '../types/story';
import { mockUsers } from './users';

export const mockStories: Story[] = mockUsers.map((u, idx) => ({
  id: `s${idx + 1}`,
  user: u,
  image: u.avatar,
  viewed: idx > 1,
}));
