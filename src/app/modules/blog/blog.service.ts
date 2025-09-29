import { Blog, Prisma } from "../../../generated/prisma";
import { prisma } from "../../config/env";

const createBlog = async (blogData: Prisma.BlogCreateInput): Promise<Blog> => {
    const newBlog = await prisma.blog.create({
        data: blogData,
    });
    console.log("NEW BLOG", newBlog);
    return newBlog;
};

const getAllBlogs = async (): Promise<Blog[]> => {
    const blogs = await prisma.blog.findMany({
        include: {
            author: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },
        },
        orderBy: {
            createdAt: "desc",
        },
    });
    return blogs;
};

const updateBlog = async (
    blogId: number,
    updateData: Prisma.BlogUpdateInput
): Promise<Blog> => {
    const existingBlog = await prisma.blog.findUnique({
        where: { id: blogId },
    });

    if (!existingBlog) {
        throw new Error("Blog dose not exist");
    }

    const updatedBlog = await prisma.blog.update({
        where: { id: blogId },
        data: updateData,
    });
    return updatedBlog;
};

//! delete blog
const deleteBlog = async (blogId: number): Promise<Blog> => {
    // check if blog exists
    const existingBlog = await prisma.blog.findUnique({
        where: { id: blogId },
    });

    if (!existingBlog) {
        throw new Error("Blog not found");
    }

    const deletedBlog = await prisma.blog.delete({
        where: { id: blogId },
    });

    return deletedBlog;
};

export const BlogService = {
    createBlog,
    getAllBlogs,
    updateBlog,
    deleteBlog,
};
