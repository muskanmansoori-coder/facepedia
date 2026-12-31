import { connectDb } from "@/connectdb/db";
import User from "@/models/user.model";
import { NextResponse } from "next/server";

export async function GET() {
    await connectDb();

    try {
        const users = await User.find();

        const usersDetailsList =users.map((user)=>{
            return {
                _id:user._id,
                firstName:user.firstName,
                lastName:user.lastName,
                occupation:user.occupation,
                profile_pic:user.profile_pic
            }
        })
        return NextResponse.json({
            msg:"all users",
            data:usersDetailsList,
            success:true
        })
    } catch (error) {
        console.log(error);
        return NextResponse.json({
            msg:"something went wrong during all users",
            error:error.message
        },{status:500})
    }
}