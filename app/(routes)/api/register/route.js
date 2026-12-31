import { connectDb } from "@/connectdb/db";
import User from "@/models/user.model";
import bcryptjs from "bcryptjs";
import { userSchema } from "@/validators/auth.validator";
import { NextResponse } from "next/server";
import uploadImage from "@/helpers/uploadImage";
import jwt from "jsonwebtoken";

export async function POST(req) {
  await connectDb();

  try {
    const formData = await req.formData();

const firstName = formData.get("firstName");
const lastName = formData.get("lastName");
const location = formData.get("location");
const occupation = formData.get("occupation");
const email = formData.get("email");
const password = formData.get("password");
const profilePic = formData.get("profile_pic");

const regData = {
  firstName,
  lastName,
  location,
  occupation,
  email,
  password,
  profile_pic: profilePic,
};

console.log("REG DATA:", regData);
    // validate data
    const { data, error } = userSchema.safeParse(regData);

    if (error) {
      const firsterr = error.issues[0].message;

      return NextResponse.json(
        {
          msg: "fill input properly",
          error: firsterr,
        },
        { status: 422 }
      );
    }

   
    const userExist = await User.findOne({ email: data.email });

    if (userExist) {
      return NextResponse.json(
        {
          msg: "user already exists, please try using another email",
        },
        { status: 409 }
      );
    }
    
    const saltRound = 10;
    const hashPassword = await bcryptjs.hash(data.password, saltRound);
    
    const uploadProfilePic = await uploadImage(data.profile_pic);
    console.log("UPLOAD PROFILE PIC:", uploadProfilePic); 
    
    const user = await User.create({
      firstName:data.firstName,
      lastName:data.lastName,
      location:data.location,
      occupation:data.occupation,
      email:data.email,
      password: hashPassword,
      profile_pic:uploadProfilePic.url,
      profileViews:Math.floor(Math.random() * 1000),
      profileImpressions:Math.floor(Math.random() * 1000),
    });

   //generateToken
   
   const token=await jwt.sign({email:user.email, userId:user._id}, process.env.JWT_SECRET,{expiresIn:"30d"})
 

 const response= NextResponse.json(
      {
        msg: "Registration successfully",
        data: user,
        token:token,
        userId:user._id.toString()
      },
      { status: 200 }
    );
    response.cookies.set("token",token,{httpOnly:true,secure:true});
return response;
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        msg: "something went wrong",
        error: error.message,
      },
      { status: 500 }
    );
  }
}