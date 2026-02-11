import BlogModel from "../Model/Blog.model";
import cloudinary from "../Config/Cloudinary";
import fs from "fs";
import { Request,Response } from "express";


const CreateBlog = async(req:Request,res:Response)=>{
  try {
     const {Title,subTitle,Description,Category,Tags} = req.body;
    if([Title,subTitle,Description,Category].some((ele)=>!ele||ele.trim()=="")||!Tags || Tags.length==0){
        return res.status(400).json({success:false,message:"All fields are required"})
    }
 
   const image= req.file;

   if(!image){
    return res.status(400).json({success:false,message:"Image is required"})
   }


   const cloudImage = await cloudinary.uploader.upload(image.path);

   fs.unlinkSync(image.path);

   const Blog = await BlogModel.create({
      Title,
      subTitle,
      Description,
      Category,
      Tags,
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
    const Blogs =  await BlogModel.find({});

 return res.status(200).json({success:true,message:"All Blog fetched successfully",Blogs});
  } catch (error) {
    if(error instanceof Error)
    console.log("something went wrong while fetching all the blogs",error.message)
  }
}








export const BlogController = {
  CreateBlog,
  getAllBlogs
}