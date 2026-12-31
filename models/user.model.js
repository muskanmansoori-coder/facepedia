import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    firstName:{
        type:String,
        min:3,
        max:100,
        required:[true, "provide first name"]
    },
    lastName:{
        type:String,
        min:3,
        max:100,
        required:[true, "provide last name"]
    },
    location:{
        type:String,
        default:""
    },
    occupation:{
        type:String,
        default:""
    },
    email:{
        type:String,
        unique:true,
        required:[true, "provide email id"]
    },
    password:{
        type:String,
        required:[true, "provide password"]
    },
    profile_pic:{
           type:String,
        default:""
    },
    profileViews:{
        type:Number,
        min:0,
        default:0
    },
    profileImpressions:{
        type:Number,
        min:0,
        default:0
    },
    friends:{
        type:Array,
        default:[]
    }
   
},
{
    timestamps:true,
}
);

const User =
  mongoose.models.User || mongoose.model("User", userSchema);

export default User;