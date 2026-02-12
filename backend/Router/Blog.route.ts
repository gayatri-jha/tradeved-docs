import express from "express"
import upload from "../Config/multer"
import {BlogController}  from "../Controller/Blog.controller";
import { adminAuth } from "../Middleware/Auth.middleware";

const router = express.Router();

router.post("/create-blog",adminAuth,upload.single("Image"),BlogController.CreateBlog);
router.get("/",BlogController.getAllBlogs);
router.get("/:BlogId",BlogController.getBlogById);
router.get("/category/:Category",BlogController.getBlogByCategory);
router.delete("/:BlogId",adminAuth,BlogController.deleteBlogById)
router.patch("/update-blog/:BlogId",upload.single("Image"),adminAuth,BlogController.UpdateBlog)

export default router