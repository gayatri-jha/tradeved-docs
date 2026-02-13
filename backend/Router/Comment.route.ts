import express from "express"
import {
    CommentController
}  from "../Controller/Comment.controller";

const router = express.Router();


router.post("/:BlogId/comment",CommentController.commentOnBlog)
router.get("/:BlogId/comment",CommentController.getCommentsOfBlogById)
router.delete("/comments/:commentId",CommentController.deleteCommentById)
router.patch("/comments/:commentId",CommentController.updateCommentById)

export default router;