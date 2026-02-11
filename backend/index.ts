import express from "express"
import dotenv from "dotenv"
import ConnectDB from "./Config/ConnectDB";

dotenv.config()

const PORT = process.env.PORT || 8080;

const app = express();

ConnectDB().then(()=>{
    console.log("database connected successfully")

    app.listen(PORT,()=>{
    console.log("server started  at port ",PORT)
    })

}).catch((err)=>{
    console.log("something went wrong in db connection")
})

