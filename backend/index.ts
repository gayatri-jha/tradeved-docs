import express from "express"
import dotenv from "dotenv"
import ConnectDB from "./Config/ConnectDB";
import BlogRouter from "./Router/Blog.route";
import CommentRouter from "./Router/Comment.route"
import AdminRouter from "./Router/Admin.route"
import "./Model/Comment.model";
import cors from "cors"
import cookieParser from "cookie-parser";

dotenv.config()

const PORT = process.env.PORT || 8080;

const app = express();

app.use(cors({origin:process.env.ORIGIN}))
app.use(express.json());
app.use(cookieParser())

app.use("/api/blogs",BlogRouter);
app.use("/api/blogs",CommentRouter);
app.use("/api/Admin",AdminRouter);




ConnectDB().then(()=>{
    console.log("database connected successfully")

    app.listen(PORT,()=>{
    console.log("server started  at port ",PORT)
    })

}).catch((err)=>{
    console.log("something went wrong in db connection",err.message)
})

