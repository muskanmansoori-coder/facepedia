import { connectDb } from "@/connectdb/db";
import { getUserDetailsFromToken } from "@/helpers/getUserDetailsFromToken";
import User from "@/models/user.model";
import { NextResponse } from "next/server";

export async function POST(request){
   await connectDb()
   try {
    const user= await getUserDetailsFromToken(request);

    const {friendId}= await request.json();

    const currentUserFriendList = user.friends;

    if(!currentUserFriendList.includes(friendId.toString())){
     await User.updateOne({_id:user._id},
        {$push:{friends : friendId}})

        await User.updateOne({_id : friendId},{
            $push :{friends : user._id?.toString()}})

            return NextResponse.json({
                msg:"friend added",
                success:true
            })
    }
    //remove friend
    await User.updateOne({_id:user._id},{
        $pull:{friends:friendId}
    })

    await User.updateOne({_id:friendId},{
        $pull :{friends : user._id?.toString()}
    })
    return NextResponse.json({
        msg:"friend remove",
        success:true,
    })
   } catch (error) {
    console.log(error.message);
    return NextResponse.json({msg:"something went wrong"},{status:500})
    
   }
}