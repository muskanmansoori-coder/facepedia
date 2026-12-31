import { NextResponse } from "next/server";
import { getUserDetailsFromToken } from "@/helpers/getUserDetailsFromToken";


import { connectDb } from "@/connectdb/db";
export  async function GET(request){
    try {
        await connectDb()
        const user = await getUserDetailsFromToken(request)
        console.log("user", user);
        return NextResponse.json({
            msg:"user get successfully",
            data:user
        },{status:200})
    } catch (error) {
        return NextResponse.json({
            msg:error.message || error,
            error:true
        })
    }
}