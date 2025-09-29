import { Request, Response } from "express";
import { BlogService } from "./blog.service";
import { success } from "zod";

const createBlog = async (req: Request, res: Response) => {
    try {
        const result = await BlogService.createBlog(req.body);

        res.status(201).json({
            success: true,
            message: "Blog created successfully",
            data: result,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to create blog",
        });
    }
};

const getAllBlogs = async (req: Request, res: Response) => {
    try {
        const result = await BlogService.getAllBlogs();
        res.status(200).json({
            success: true,
            message: "All blog retrieve successfully",
            data: result,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch blogs",
        });
    }
};

const updateBlogs = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const blogId = Number(id)
        const result = await BlogService.updateBlog(blogId, req.body);
        res.status(200).json({
            success: true,
            message: "Blog updated successfully",
            data: result,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to update blogs",
        });
    }
};

const deleteBlog = async (req: Request, res: Response) => {
  try {
    const blogId = Number(req.params.id);
    if (isNaN(blogId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog ID",
      });
    }

    const result = await BlogService.deleteBlog(blogId);

    res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
      data: null,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to delete blog",
    });
  }
};

export const BlogController = {
    createBlog,
    getAllBlogs,
    updateBlogs,
    deleteBlog
};
