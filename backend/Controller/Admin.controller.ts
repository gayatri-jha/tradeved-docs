import AdminModel from "../Model/Admin.model";
import { Request,Response } from "express";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import crypto from "crypto";
import sendMail from "../Utils/SendMail";
import cloudinary from "../Config/Cloudinary";
import fs from "fs";



interface User {
    Email:string;
    Password : string;
    UserName:string
}


const signupUser = async(req:Request,res:Response)=>{
    try {
        const {UserName,Email,Password}=req.body as User;

        if(!UserName||!Email||!Password){
            return res.status(401).json({success:false,message:"All fields are required"});
        }

        const file =req.file;
        let cloudImage;
        if(file){
         const result = await cloudinary.uploader.upload(file.path, {
            folder: "profile",
            resource_type: "image",
            quality: "auto",
             });
          cloudImage= result.secure_url;
           fs.unlinkSync(file.path);
            }

       const user =  await AdminModel.findOne({Email:Email})

        if(user&&user.isEmailVerified){
            return res.status(401).json({success:false,message:"User is Already Registered"});
        }

        if(user&&user.isEmailVerified==false&&(user.emailVerificationExpires!)>(new Date())){
         return res.status(401).json({success:false,message:"Verfication Link sended to your Email"})
        }

        if(user){
            await AdminModel.deleteOne({Email:Email })
        }

         const token = crypto.randomBytes(32).toString("hex");

         const verificationLink =   `${process.env.FRONTEND_URI}/verify-email?token=${token}`



       

        const isSended = await sendMail(Email,verificationLink)



    if(isSended){
 
         const salt = await bcrypt.genSalt(10);
        const hashedPassword =   await bcrypt.hash(Password,salt);


        
        const tokenExpiry = new Date(Date.now() + 1000 * 60 * 30);

        await AdminModel.create({
                Email,
                UserName:UserName,
                Password:hashedPassword,
                ...(cloudImage && { profilePic: cloudImage }),
              emailVerificationToken:token,
              emailVerificationExpires:tokenExpiry
              
          
        })

         return res.status(200).json({success:true,message:"Please Verify Your Email"});

    }
    else {
        return res.status(500).json({success:false,message:"Failed to send email"});
    }
   

    } catch (error) {
        if(error instanceof Error)
        console.log("something went wrong while signup user",error.message);
        return res.status(500).json({success:false,message:"Internal server Error"})
    }
}







const verifyEmail = async(req:Request,res:Response)=>{
    try {
  
        const {token}=req.params;

        if (!token || Array.isArray(token)) {
      return res.status(401).json({ success: false, message: "Invalid User" });
    }


        const user = await AdminModel.findOne({
      emailVerificationToken: token 
       });


       if(!user){
        return res.status(401).json({success:false,message:"Invaid User"});
       }

     if((user.emailVerificationExpires!)<(new Date())){
        return res.status(401).json({success:false,message:"Token Expire"});
     }


     
    await AdminModel.findOneAndUpdate(
  { emailVerificationToken: token }, 
  {
    $set: {
      isEmailVerified: true,
      emailVerificationToken: null,
    },
  },
  { new: true } 
);

     return res.status(200).json({success:true,message:"User Verified Successfully"});



        
    } catch (error) {
        if(error instanceof Error)
       console.log("something went wrong while verifing the email address",error.message); 
    return res.status(500).json({success:false,message:"Internal Server Error"});
    }
}








const loginUser = async(req:Request,res:Response)=>{
    try {
        const {Email,Password} = req.body;
        if(!Email||!Password){
            return res.status(401).json({success:false,message:"All fields are required"});
        }
    

       const user = await  AdminModel.findOne({Email:Email})

        if(!user){
            return res.status(401).json({success:false,message:"User is not Registered"});
        }

        if(!user.isEmailVerified){
            return res.status(401).json({success:false,message:"Your Email is not verified, Please verify your email"})
        }


        const payload = {
            id:user._id,
            Email:user.Email,
        }


         const secret = process.env.JWT_SECRET 
        if (!secret) {
       throw new Error("JWT_SECRET is not set in environment variables");
        }

       
         const token = jwt.sign(payload, secret, { expiresIn: '3h' });

        const loginUserDetails = await AdminModel
                          .findOne({ Email: Email })
                           .select("-Password -isEmailVerified -emailVerificationToken -emailVerificationExpires");

        return res
      .status(200)
     .cookie("token", token, {
    maxAge: 3 * 60 * 60 * 1000, 
    httpOnly: true,            
    secure: process.env.NODE_ENV === "production", 
    sameSite: "lax",        
  })
  .json({ success :true, message: "Login successful" , loginUserDetails });
        
    } catch (error) {
        if(error instanceof Error)
        console.log("something went wrong while login user",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"});
    }
}








const logoutUser = async(req:Request,res:Response)=>{
try {
  res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({ success: true, message: "Logout successful" });
  
} catch (error) {
  if(error instanceof Error)
    console.log("something went wrong while logout the user",error.message);
  return res.status(500).json({success:false,message:"Internal server Error"});
}
}





const updateProfile = async (req: Request, res: Response) => {
  try {
    const { UserName } = req.body;

    const file = req.file as Express.Multer.File | undefined;

    const userId = (req as any).admin?.id;

    if (!userId) {
      return res.status(401).json({success: false,message: "Unauthorized"});
    }

    const existingUser = await AdminModel.findById(userId);

    if (!existingUser) {
      return res.status(404).json({success: false,message: "User not found"});
    }

    let profilePicUrl: string | undefined;

    if (file) {
      const result = await cloudinary.uploader.upload(file.path, {
        folder: "profile",
        resource_type: "image",
        quality: "auto",
      });

      profilePicUrl = result.secure_url;

    
      fs.unlinkSync(file.path);
    }

   
    if (UserName) {
      existingUser.UserName = UserName;
    }

    if (profilePicUrl) {
      existingUser.profilePic = profilePicUrl;
    }

    await existingUser.save();

    return res.status(200).json({success: true,message: "Profile updated successfully",
      user: {
        UserName: existingUser.UserName,
        Email: existingUser.Email,
        profilePic: existingUser.profilePic,
      },
    });

  } catch (error) {
    if (error instanceof Error) {
      console.log("something went wrong while updating profile", error.message);
    }

    return res.status(500).json({ success: false, message: "Internal server Error"});
  }
};


export const Admin  = {
    signupUser,
    verifyEmail,
    loginUser,
    logoutUser,
    updateProfile
}