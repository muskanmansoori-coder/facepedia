import { connectDb } from "@/connectdb/db";
import { getUserDetailsFromToken } from "@/helpers/getUserDetailsFromToken";
import Post from "@/models/Post.model";

import { NextResponse } from "next/server";
import { success } from "zod";

export async function POST(request){
    await connectDb()
    try {
        const user =await getUserDetailsFromToken(request);
       // console.log("Logged in user:", user);
//console.log("User ID:", user?._id);
        const {_id}=await request.json();

        const post = await Post.findOne({_id:_id})
        //checking user is find in like array
        if(post.like.includes(user._id)){
            const updatePost=post.updateOne({_id:_id},{
                $pull:{like:user._id}
            })
            const postddata=await Post.findOne({_id:_id})
            return NextResponse.json({
                msg:"Like",
                data:postddata.like,
                success:true
            })

        }
        const updatePost=await Post.updateOne({_id:_id},{
            $push:{like:user._id}
        });

        const postddata=await Post.findOne({_id:_id})

        return NextResponse.json({
            msg:"liked",
             data:postddata.like},{status:200

             })
    } catch (error) {
        console.log("like errror",error);
        
        return NextResponse.json({msg:"like is not found", error:error.message},{status:500})
    }
}