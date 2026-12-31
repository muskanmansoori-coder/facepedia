import { NextResponse } from "next/server";
import jwt from "jsonwebtoken"
import User from "@/models/user.model";
import { connectDb } from "@/connectdb/db";
export const getUserDetailsFromToken = async(request) => {
 await connectDb()
try {
    const token=request.cookies.get("token")?.value || ''
    console.log("token:", token);
    if(!token){
        return NextResponse.json({msg:"unauthorised, token not found"},{status:401})
    }
   
        const userData=jwt.verify(token, process.env.JWT_SECRET);
        console.log("userData", userData);
        const user=await User.findOne({_id:userData.userId})
        console.log("loginuser",user);
        return user
    

 
    
} catch (error) {
    console.log(error);
    return NextResponse.json({msg:"somethine went wrong", error:error.message},{status:500})
}
}