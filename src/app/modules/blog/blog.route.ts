import { Router } from "express";
import { BlogController } from "./blog.controller";

const router = Router();

router.post("/create", BlogController.createBlog);
router.get("/", BlogController.getAllBlogs);
router.patch("/:id", BlogController.updateBlogs);
router.delete("/:id", BlogController.deleteBlog);

export const BlogRouter = router;
