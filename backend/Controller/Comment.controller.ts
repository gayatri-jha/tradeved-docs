import CommentModel from "../Model/Comment.model"
import { Request,Response } from "express";



const commentOnBlog = async(req:Request,res:Response)=>{
  try {
    const {UserName,Message}=req.body;

   if(!UserName||!Message){
    return res.status(400).json({success:false,message:"All fields required"});
   }

    const {BlogId} = req.params;
    if(!BlogId){
      return res.status(400).json({success:false,message:"Invalid Request"});
    }

  await CommentModel.create({
      UserName,
      Message,
      Blog:BlogId
    });

    

const comments = await CommentModel.find({Blog:BlogId}).select("-Blog");

    return res.status(200).json({success:true,message:"Commented Successfully",comments})
    
  } catch (error) {
    if(error instanceof Error)
    console.log("something went wrong while commenting on the blog",error.message);
    return res.status(500).json({success:false,message:"Internal server Error"});
  }
}





const getCommentsOfBlogById = async(req:Request,res:Response)=>{
  try {
    const {BlogId}=req.params;
    if(!BlogId){
      return res.status(400).json({success:true,message:"Invalid Request"});
    }

    const comments = await CommentModel.find({Blog:BlogId}).select("-Blog");

    return res.status(200).json({success:true,message:"Comments fetched Successfully",comments})
    
  } catch (error) {
    if(error instanceof Error)
    console.log("something went wrong while fetching comments of blog",error.message);

    return res.status(500).json({success:false,message:"Internal server error"});
  }
}


const deleteCommentById = async(req:Request,res:Response)=>{
  try {
    const {commentId} = req.params;

    await CommentModel.findByIdAndDelete(commentId);
    return res.status(200).json({success:true,message:"Comment Deleted Successfully"})
    
  } catch (error) {
    if(error instanceof Error){
     console.log("something went wrong while deleting comment",error.message);
    }
    return res.status(500).json({success:false,message:"Internal server Error"});
  }
}




const updateCommentById = async(req:Request,res:Response)=>{
  try {

    const {UserName,Message} = req.body;

    if(!UserName||!Message){
      return res.status(400).json({success:false,message:"All fields are required"});
    }

    const {commentId} = req.params;

       const updatedComment = await CommentModel.findByIdAndUpdate(commentId,
            {$set :{UserName,Message}},
            { returnDocument: "after", runValidators: true } 
          )

      if (!updatedComment) {
      return res.status(404).json({ success: false, message: "Comment not found" });
    }

       return res.status(200).json({success:true,message:"Comment Updated Successfully",comment:updatedComment})
    
  } catch (error) {
    if(error instanceof Error)
    console.log("something went wrong while updating the comment",error.message);
  return res.status(500).json({success:false,message:"Internal Server Error"});
  }
}




export const CommentController = {
    commentOnBlog,
  getCommentsOfBlogById,
  deleteCommentById,
  updateCommentById
}
