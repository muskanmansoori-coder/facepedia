import Post from "@/models/Post.model";
import User from "@/models/user.model";
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        const {userId} =await request.json();
        if (!userId) {
            return NextResponse.json(
                { msg: "userId is required", error: true },
                { status: 400 }
            );
        }


        const user =await User.findOne({_id:userId})
//friends
        const  friendListId = user.friends || []

        const friendList = await User.find({
            _id: {$in: friendListId }
        })
        const friends = friendList.map((userData)=>{
            return{
                _id:userData._id,
                firstName:userData.firstName,
                lastName:userData.lastName,
                occupation:userData.occupation,
                profile_pic:userData.profile_pic,
            }
        }
    )
    //post
    const post = await Post.find({userId : userId}).populate("userId").sort({createdAt:-1})
        return NextResponse.json({
            data:user,
            friends:friends,
            post:post,
             msg:"user details",
             success:true},{status:200})
    } catch (error) {
       return NextResponse.json({msg:error.message || error,error:true},{status:500}) 
    }
}

{/*import User from "@/models/user.model";
import { NextResponse } from "next/server";
import { connectDb } from "@/connectdb/db";

export async function POST(request) {
    try {
        await connectDb();

        const { userId } = await request.json();

        if (!userId) {
            return NextResponse.json(
                { msg: "userId is required", error: true },
                { status: 400 }
            );
        }

        const user = await User.findById(userId);

        // User nahi mila to aage code execute nahi hoga
        if (!user) {
            return NextResponse.json(
                { msg: "User not found", error: true },
                { status: 404 }
            );
        }

        const friendListId = user.friends || [];

        const friendList = await User.find({
            _id: { $in: friendListId }
        }).select("_id firstName lastName occupation profile_pic");

        return NextResponse.json({
            data: {
                ...user.toObject(),
                friends: friendList
            },
            msg: "User details fetched successfully",
            success: true
        }, { status: 200 });

    } catch (error) {
        console.error("USER DETAILS API ERROR:", error);

        return NextResponse.json(
            { msg: error.message || "Internal server error", error: true },
            { status: 500 }
        );
    }
}*/}