import express from "express"
import upload from "../Config/multer"
import {
    BlogController
}  from "../Controller/Blog.controller";

const router = express.Router();

router.post("/create-blog",upload.single("Image"),BlogController.CreateBlog);
router.get("/",BlogController.getAllBlogs);
router.get("/:id",BlogController.getBlogById)


export default router