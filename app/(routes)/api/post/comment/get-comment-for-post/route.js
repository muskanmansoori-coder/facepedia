import { connectDb } from "@/connectdb/db";
import { getUserDetailsFromToken } from "@/helpers/getUserDetailsFromToken";
import Post from "@/models/Post.model";
import { NextResponse } from "next/server";

/** save comment **/
export async function POST(request) {
    await connectDb();
    try {
const user = await getUserDetailsFromToken(request);
if(!user){
    return  NextResponse.json({
        msg:"please login",
        error:true
    })
}
const {postId} = await request.json();

const commentList = await Post.findById(postId).populate("userId")
    .populate("comment.userId");
        return NextResponse.json({msg:"post comment is found successfully",data:commentList},{status:200})
    } catch (error) {
        return NextResponse.json({msg:"post comment is not found",error:error.message},{status:500})
    }
}