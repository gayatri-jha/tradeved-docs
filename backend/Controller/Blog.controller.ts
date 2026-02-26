import BlogModel from "../Model/Blog.model";
import cloudinary from "../Config/Cloudinary";
import fs from "fs";
import { Request,Response } from "express";
import CommentModel from "../Model/Comment.model";
import { Admin } from "./Admin.controller";
import mongoose from "mongoose";



const CreateBlog = async(req:Request,res:Response)=>{
  try {
    const AdminId=req.admin?.id;

     const {Title,subTitle,Description,Category,Tags} = req.body;

    if([Title,subTitle,Description,Category].some((ele)=>!ele||ele.trim()=="")||!Tags || Tags.length==0){
        return res.status(400).json({success:false,message:"All fields are required"})
    }

    if(!AdminId){
      return res.status(401).json({success:false,message:"Invalid User"});
    }
 
   const image= req.file;

   if(!image){
    return res.status(400).json({success:false,message:"Image is required"})
   }


   const cloudImage = await cloudinary.uploader.upload(image.path, {
    folder: "blogs",
    resource_type: "image",
    quality: "auto",
     });

   fs.unlinkSync(image.path);

   const Blog = await BlogModel.create({
      Title,
      subTitle,
      Description,
      Category,
      Tags,
      Author:new mongoose.Types.ObjectId(AdminId),
      Image:cloudImage.secure_url
   })

    return res.status(200).json({success:true,message:"Blog Created Successfully",Blog});

  } catch (error) {

    if(error instanceof Error)
    console.log("something went wrong while creating the blog",error.message);

    return res.status(500).json({success:true,message:"Internal server error"});
  }
}




const getAllBlogs = async(req:Request,res:Response)=>{
  try {
    const Blogs =  await BlogModel.find({}).populate("Author","UserName Email _id");

 return res.status(200).json({success:true,message:"All Blog fetched successfully",Blogs});

  } catch (error) {
    if(error instanceof Error)
    console.log("something went wrong while fetching all the blogs",error.message)
  }
}



const getBlogById = async(req:Request,res:Response)=>{
  try {
   const {BlogId}=req.params;
   if(!BlogId){
    return res.status(400).json({success:false,message:"Invalid Request"});
   }

      const Blog =  await BlogModel.findById(BlogId).populate("Author","UserName Email _id");

      if(!Blog){
        return res.status(400).json({success:false,message:"No Blog Found"});
      }

      return res.status(200).json({success:true,message:"Blog fetched successfully",Blog});

    
  } catch (error) {
    if(error instanceof Error)
    console.log("something went wrong while get a single blog",error.message);

  return res.status(500).json({success:true,message:"Internal Server Error"});
  }
}



const getBlogByCategory = async(req:Request,res:Response)=>{
  try {
     const {Category} = req.params;
    
     if(!Category){
      return res.status(400).json({success:false,message:"Invalid Request"});
     }

      const Blogs = await BlogModel.find({Category:Category}).populate("Author","UserName Email _id");

     return res.status(200).json({success:true,message:"Blogs based on category are fetched successfully",Blogs});

  } catch (error) {
    if(error instanceof Error)
      console.log("something went wrong while fetching data based on category",error.message);

    return res.status(500).json({success:false,message:"Internal server error"});
  }
}



 const deleteBlogById=async(req:Request,res:Response)=>{
  try {
    const {BlogId}=req.params;
    await CommentModel.deleteMany({Blog:BlogId});
    await BlogModel.findByIdAndDelete(BlogId);

    return res.status(200).json({success:true , message:'Blog deleted successfully'})

  } catch (error) {
    if(error instanceof Error)
      console.log("something went wrong while deleting blog by id",error.message);

    res.json({success:false , message:"Internal server Error"})
  }
}






 const UpdateBlog = async (req: Request, res: Response) => {
  try {
    const { BlogId } = req.params;
    const { Title, subTitle, Description, Category, Tags } = req.body;

    if ((Title && Title.trim() === "") ||(subTitle && subTitle.trim() === "")
       ||(Description && Description.trim() === "") || 
       (Category && Category.trim() === "")) {
      return res.status(400).json({success: false,message: "Fields cannot be empty"});
    }

    const existingBlog = await BlogModel.findById(BlogId);

    if (!existingBlog) {
      return res.status(404).json({ success: false, message: "Blog not found"});
    }

    

    let imageUrl = existingBlog.Image;

    if (req.file) {
      const image = req.file;
      const cloudImage = await cloudinary.uploader.upload(image.path, {
       folder: "blogs",
       resource_type: "image",
       quality: "auto",
        });

      fs.unlinkSync(image.path);
 
      if (existingBlog.Image) {
        const publicId = existingBlog.Image.split("/").pop()?.split(".")[0];
        if (publicId) {
          await cloudinary.uploader.destroy(publicId);
        }
      }

      imageUrl = cloudImage.secure_url;
    }

    const updatedBlog = await BlogModel.findByIdAndUpdate(
      BlogId,
      {
        Title: Title ?? existingBlog.Title,
        subTitle: subTitle ?? existingBlog.subTitle,
        Description: Description ?? existingBlog.Description,
        Category: Category ?? existingBlog.Category,
        Tags: Tags ?? existingBlog.Tags,
        Image: imageUrl,
      },
       { returnDocument: "after", runValidators: true } 
    );

    return res.status(200).json({success: true,message: "Blog updated successfully",blog: updatedBlog});
  } catch (error) {
    if (error instanceof Error) {
      console.log("Error updating blog:", error.message);
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};









export const BlogController = {
  CreateBlog,
  getAllBlogs,
  getBlogById,
  getBlogByCategory,
  deleteBlogById,
  UpdateBlog
}