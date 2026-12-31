 {/*const { connectDb } = require("@/connectdb/db");
const { getUserDetailsFromToken } = require("@/helpers/getUserDetailsFromToken");
const { default: User } = require("@/models/user.model");
const { NextResponse } = require("next/server");

export async function GET(request) {
    await connectDb();
    try {
      const user=await  getUserDetailsFromToken(request);
console.log("userrrrrrrrrrrrrrrrrr",user);

const friendListId = user?.friends || [];
    
      const friends = friendListId.map(async(userId)=>{
        const userDetails = await User.findOne({_id:userId})
        return {
            _id:userDetails._id,
            firstName:userDetails.firstName,
            lastName:userDetails.lastName,
            occupation:userDetails.occupation,
            profile_pic:userDetails.profile_pic
        }
      })
      return NextResponse.json({
        msg:"friend list",
        data:friends,
        success:true
      })
    } catch (error) {
        console.log(error);
        return NextResponse.json({msg:"something went wrong"},{status:500})
    }
}*/}


const { connectDb } = require("@/connectdb/db");
const { getUserDetailsFromToken } = require("@/helpers/getUserDetailsFromToken");
const { default: User } = require("@/models/user.model");
const { NextResponse } = require("next/server");

export async function GET(request) {
  try {
    await connectDb();

    const user = await getUserDetailsFromToken(request);

    // Check whether authentication failed
    if (!user || !user._id) {
      return NextResponse.json(
        { msg: "Unauthorized: token missing or invalid", success: false },
        { status: 401 }
      );
    }

    const friendListId = user.friends || [];

    const friends = await Promise.all(
      friendListId.map(async (userId) => {
        const userDetails = await User.findById(userId);

        if (!userDetails) return null;

        return {
          _id: userDetails._id,
          firstName: userDetails.firstName,
          lastName: userDetails.lastName,
          occupation: userDetails.occupation,
          profile_pic: userDetails.profile_pic,
        };
      })
    );

    return NextResponse.json({
      msg: "friend list",
      data: friends.filter(Boolean),
      success: true,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { msg: "Something went wrong", success: false },
      { status: 500 }
    );
  }
}
