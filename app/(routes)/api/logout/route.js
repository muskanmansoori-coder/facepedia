import { NextResponse } from "next/server";

export async function GET() {
    try {
        const response = NextResponse.json({
            msg:"Logout successfully",
            success:true,
        })

        const cookiesOption = {
            httpOnly:true,
            secure:true,
        }
        response.cookies.set("token", "" , cookiesOption);
        return response;
    } catch (error) {
        
    }
}