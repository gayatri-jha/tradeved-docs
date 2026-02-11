import express from "express"
import dotenv from "dotenv"

dotenv.config()

const PORT = process.env.PORT || 5000;

const app = express();

app.listen(4000,()=>{
    console.log("server is listen at port",PORT)
})