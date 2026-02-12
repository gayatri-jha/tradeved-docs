import mongoose from "mongoose"
import AdminModel from "../Model/Admin.model";
import bcrypt from "bcrypt"
import dotenv from "dotenv"

dotenv.config();

const URI : string = String(process.env.MONGO_URI)

const ConnectDB = async()=>{
    try {
        await mongoose.connect(URI)

       const admin = await AdminModel.findOne({Email:process.env.ADMIN_EMAIL});
       if(!admin){
        if (!process.env.ADMIN_PASSWORD) {
          throw new Error("ADMIN_PASSWORD not set in environment");
            }
               const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD,10);

         const admin = await new AdminModel({ Email: process.env.ADMIN_EMAIL, Password: hashedPassword});
        
             await admin.save();
       }

    } catch (error) {
        if(error instanceof Error)
        console.log("something went wrong while connected to db",error.message)
    process.exit(1);
    }
}

export default ConnectDB;