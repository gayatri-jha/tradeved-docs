import mongoose , {Document, Model} from "mongoose";

interface Comment extends Document{
    UserName : string,
    Message :string,
}


const CommentSchema = new mongoose.Schema<Comment>({
    UserName :{
        type:String,
        required:true
    },
    Message : {
        type:String,
        required:true
    },


},{timestamps:true})

const CommentModel :Model<Comment> = mongoose.model<Comment>("Comment",CommentSchema);

export default CommentModel;