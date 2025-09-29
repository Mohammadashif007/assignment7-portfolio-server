// src/interfaces/post.interface.ts

import { IUser } from "../user/user.interface";



export interface IBlog {
  id: number;
  title: string;
  content: string;
  thumbnail?: string;
  isFeatured: boolean;
  timeToRead: string;
  authorId: number;
  author?: IUser;   // relation back to user
  createdAt: Date;
  updatedAt: Date;
}
