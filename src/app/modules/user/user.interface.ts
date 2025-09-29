import { IBlog } from "../blog/blog.interface";

export interface IUser {
    id: number;
    email: string;
    name: string;
    password: string;
    posts?: IBlog[]; // optional relation
    createdAt: Date;
    updatedAt: Date;
}
