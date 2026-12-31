import mongoose, { model } from "mongoose";
import User from "./user.model";


const commentSchema =new mongoose.Schema({
    description:{
        type:String,
        default:""
    },
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
})

const postSchema = new mongoose.Schema({
    description:{
        type:String,
        default:""
    },
    image:{
        type:String,
        default:""
    },
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    like:{
        type:Array,
        default:[]
    },
    comment: {
        type: [commentSchema],
        default: []
    }
}
,{
    timestamps:true
})

const Post=mongoose.models.Post || mongoose.model("Post",postSchema);

export default Post