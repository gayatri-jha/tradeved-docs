import mongoose, { Document, Model, Schema } from "mongoose";

export interface InputAdmin extends Document {
  Email: string;
  Password: string;
  UserName: string;
  profilePic?:string;
  isEmailVerified: boolean;
  emailVerificationToken?: string;
  emailVerificationExpires?: Date;
}

const AdminSchema: Schema<InputAdmin> = new Schema<InputAdmin>({
  Email: {
    type: String,
    required: true,
    unique: true,
  },

  UserName: {
    type: String,
    required: true,
  },

  Password: {
    type: String,
    required: true,
  },

  profilePic:{
    type:String,
    default :"https://cdn-icons-png.flaticon.com/512/149/149071.png"
  },

  isEmailVerified: {
    type: Boolean,
    default: false,
  },

  emailVerificationToken: {
    type: String,
  },

  emailVerificationExpires: {
    type: Date,
  },
}, { timestamps: true });

const  AdminModel = mongoose.model<InputAdmin>("Admin", AdminSchema);

export default AdminModel;

