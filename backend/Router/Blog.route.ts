import express from "express"
import upload from "../Config/multer"
import {
    BlogController
}  from "../Controller/Blog.controller";

import { adminAuth } from "../Middleware/Auth.middleware";

const router = express.Router();

router.post("/create-blog",adminAuth,upload.single("Image"),BlogController.CreateBlog);
router.get("/",BlogController.getAllBlogs);
router.get("/:id",BlogController.getBlogById);
router.get("/category/:Category",BlogController.getBlogByCategory);
router.delete("/:id",adminAuth,BlogController.deleteBlogById)
router.patch("/update-blog/:id",upload.single("Image"),adminAuth,BlogController.UpdateBlog)

export default router