import { connectDb } from "@/connectdb/db";
import { NextResponse } from "next/server";
import uploadImage from "@/helpers/uploadImage.js"
import { getUserDetailsFromToken } from "@/helpers/getUserDetailsFromToken";
import Post from "@/models/Post.model";

export async function POST(request) {
    await connectDb()
    try {
        const user =await getUserDetailsFromToken(request);
if(!user){
    return NextResponse.json({msg:"please login!", error:true},{status:401})
}
        const formData =await request.formData()
        const description = formData.get("description")
        const image=formData.get("image")

        console.log("description", description);
        console.log("image",image);
        let uploaddImage = "";

        if (image && image.size > 0) {
            uploaddImage = await uploadImage(image);
        }

        const payload = {
            image:uploaddImage.url,
            description: description,
            userId:user._id
        };
        const post =new Post(payload)
        const savePost = await post.save()

        console.log("payload", payload);
        return NextResponse.json({
            msg:"image or description upload successfull",
            success:true,
            data:savePost
        })
    } catch (error) {
        console.log(error);
        return NextResponse.json({
            msg:"something went wrong during upload",
            
        },{status:500})
        
    }
}