import express from "express"
import {
    CommentController
}  from "../Controller/Comment.controller";

const router = express.Router();



router.post("/:id/comment",CommentController.commentOnBlog)
router.get("/:id/comment",CommentController.getCommentsOfBlogById)
router.delete("/comments/:commentId",CommentController.deleteCommentById)
router.patch("/comments/:commentId",CommentController.updateCommentById)

export default router;