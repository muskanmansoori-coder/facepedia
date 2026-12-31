import { connectDb } from "@/connectdb/db";
import Post from "@/models/Post.model";
import { NextResponse } from "next/server";

export async function GET(req){
    await connectDb()
try {
    const post = await Post.find().populate("userId").sort({createdAt:-1})
   // console.log("Fetched Posts:", post);

    return NextResponse.json({
        data:post,
        msg:"post",
        success:true
    })
   
} catch (error) {
    return NextResponse.json({msg:error.message, error:true},{status:500})
}
}