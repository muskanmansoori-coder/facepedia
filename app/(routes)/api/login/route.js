import User from "@/models/user.model";
import { userLoginSchema} from "@/validators/auth.validator";
import { NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { connectDb } from "@/connectdb/db";

export async function POST(req){
    await connectDb()
try {
    const body=await req.json();
    const {data, error}=await userLoginSchema.safeParse(body);
    if(error){
        const firsterr=error.issues[0].message;
        return NextResponse.json({msg:"something went wrong", error:firsterr},{status:422})
    }
    const {email, password} = data;
    const userExist = await User.findOne({email:email});

    if(!userExist){
        return NextResponse.json({msg:"user is not exist pls try again"},{status:401})
    }
    const comparePassword=await bcryptjs.compare(password,userExist.password);
    console.log("com", comparePassword);

    if(!comparePassword){
        return NextResponse.json({msg:"Invalid credentials"},{status:404})
    }
    //generateToken
 
  const token=await jwt.sign({email:userExist.email, userId:userExist._id}, process.env.JWT_SECRET,{expiresIn:"30d"})
   
const response = NextResponse.json({msg:"Login successfull", data:userExist, token:token, userId:userExist._id.toString()},{status:200})
response.cookies.set("token",token,{httpOnly:true,secure:true});
return response;
}catch(error){
    console.log(error);
    return NextResponse.json({msg:"something went wrong", error:error.message}, {status:500})
}
}