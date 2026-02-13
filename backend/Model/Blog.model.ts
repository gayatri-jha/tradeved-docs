import mongoose , {Document,Model} from "mongoose";

interface InputBlog extends Document {
  Title: string;
  subTitle: string;
  Description: string;
  Category: string;
  Tags : string[];
  Image: string;
}

const PostBlogSchema = new mongoose.Schema<InputBlog>({
    Title :{
        type:String,
        required:true,
        
    },
    subTitle : {
    type:String,
    required:true,
    
    },
    Description :{
        type:String,
        required:true,
        
    },
    Category:{
        type:String,
        required:true
    },
    Tags:{
        type:[String],
        default : []
    },
    Image :{
        type:String,
        required:true
    },
   
},{timestamps:true})

 const BlogModel:Model<InputBlog> =  mongoose.model<InputBlog>("Blog",PostBlogSchema);

 export default BlogModel;
