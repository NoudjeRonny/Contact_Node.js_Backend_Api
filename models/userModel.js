import mongoose, { Types } from "mongoose";

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: [true, "Please Enter the user name"]
    },
    email: {
          type:String,
          required: [true, "Please Enter the user email"],
          unique: [true, "this email already exist"]
    },
    password: {
        type: String,
        required: [true, "please Enter your password"]
    }},
    {
    timestamps: true,
    }
);

export default mongoose.model("User", userSchema);