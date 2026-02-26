import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config();

const URI : string = String(process.env.MONGO_URI)

const ConnectDB = async()=>{
    try {
        await mongoose.connect(URI)


    } catch (error) {
        if(error instanceof Error)
        console.log("something went wrong while connected to db",error.message)
    process.exit(1);
    }
}

export default ConnectDB;