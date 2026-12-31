import { connectDb } from "@/connectdb/db";
import { getUserDetailsFromToken } from "@/helpers/getUserDetailsFromToken";
import Post from "@/models/Post.model";

import { NextResponse } from "next/server";

export async function POST(request){
    await connectDb();
    try {
        const user=await getUserDetailsFromToken(request);
        if(!user){
            return NextResponse.json({
                msg:"please login",
                error:error.message
            })
        }
        const {description, postId}=await request.json();
        console.log("Logged in user:", user);
console.log("User ID:", user?._id);
        const payload = {
            description: description,
            userId: user._id
        };
        
       const commentPost= await Post.updateOne(
            { _id: postId },
            {
                $push: { comment: payload }
            }
        );
        console.log("Comment saved:", commentPost);
        const commentList = await Post.findById(postId)
    .populate("userId")
    .populate("comment.userId");
        return NextResponse.json({
            msg:"comment",
            data:commentList,
            success:true
        })
    } catch (error) {
        return NextResponse.json({
            msg:"something went wrong",
            error:error.message
        })
    }
}