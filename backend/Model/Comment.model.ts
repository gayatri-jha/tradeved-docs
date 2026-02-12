import mongoose , {Document, Model, Types} from "mongoose";

interface Comment extends Document{
    UserName : string;
    Message :string;
    Blog: Types.ObjectId;
}


const CommentSchema = new mongoose.Schema<Comment>({
    UserName :{
        type:String,
        required:true,
        trim:true
    },
    Message : {
        type:String,
        required:true,
        trim:true
    },
    Blog:{
        type : mongoose.Schema.Types.ObjectId,
        ref: "Blog"
    }


},{timestamps:true})

const CommentModel :Model<Comment> = mongoose.model<Comment>("Comment",CommentSchema);

export default CommentModel;