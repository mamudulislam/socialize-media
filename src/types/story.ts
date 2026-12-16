import { User } from './user';

export interface Story {
  id: string;
  user: User;
  image: string;
  viewed?: boolean;
}
