import AdminModel from "../Model/Admin.model";
import { Request,Response } from "express";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

 const adminLogin = async (req: Request, res: Response) => {
  try {
    const { Email, Password } = req.body;

    if(!Email||!Password){
        return res.status(400).json({success:false,message:"All fields are required"})
    }

    const admin = await AdminModel.findOne({ Email });
    if (!admin) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(Password,admin.Password)
   
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }


    const token = await  jwt.sign(
      { id: admin._id, email: admin.Email },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" } 
    );


const cookieOptions = {
  httpOnly: true,          
  secure: process.env.NODE_ENV === "production", 
  sameSite: "strict" as const, 
  maxAge: 60 * 60 * 1000,  
};

    return res.status(200).cookie("token",token,cookieOptions)
            .json({ success: true,message:"Admin Login Successfully", token });
            
  } catch (error) {
    if(error instanceof Error)
    console.error("Admin login error:", error.message);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};




const adminLogout = async(req:Request,res:Response)=>{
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


export const Admin  = {
    adminLogin,
    adminLogout
}