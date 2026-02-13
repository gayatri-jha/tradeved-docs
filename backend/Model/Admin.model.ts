import mongoose, { Document, Model,Schema} from "mongoose";

interface InputAdmin extends Document {
  Email: string;
  Password: string;
}


const AdminSchema : Schema<InputAdmin> = new Schema<InputAdmin>({
  Email: {
    type: String,
    required: true,
    unique: true, 
     },
  Password: { 
    type: String, 
    required: true
 },
});


const AdminModel: Model<InputAdmin> = mongoose.model<InputAdmin>("Admin", AdminSchema);
export default AdminModel;
