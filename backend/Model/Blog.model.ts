import mongoose , {Document,Model, ObjectId} from "mongoose";

interface InputBlog extends Document {
  Title: string;
  subTitle: string;
  Description: string;
  Category: string;
  Tags : string[];
  Image: string;
 comments: mongoose.Schema.Types.ObjectId[];
}

const PostBlogSchema = new mongoose.Schema<InputBlog>({
    Title :{
        type:String,
        required:true
    },
    subTitle : {
    type:String,
    required:true
    },
    Description :{
        type:String,
        required:true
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
    comments: [{
             type: mongoose.Schema.Types.ObjectId, 
             ref: 'Comment'
         }
    ],

},{timestamps:true})

 const BlogModel:Model<InputBlog> =  mongoose.model<InputBlog>("Blog",PostBlogSchema);

 export default BlogModel;
