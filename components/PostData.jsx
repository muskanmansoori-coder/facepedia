"use client"
import { useAuth } from '@/providers/provider'
import Image from 'next/image';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';


function PostData({allPost, handleAddFriend}) {
   
    const {usercrr}=useAuth()
const[likeData,setLikeData] =useState(allPost?.like || []);
const[commentData,setCommentData] =useState(allPost?.comment || []);
const[openComment,setOpenComment]=useState(false)
const[comment,setComment]=useState("")
//console.log("allpostdata",allPost);
//currentUserLikes
const currentUserLikes = likeData?.some(
    (id) => id.toString() === usercrr?._id?.toString()
  );
console.log("currentUserLikes",currentUserLikes);

//isDisplayAddFriend
const isDisplayAddFriend =usercrr?.friends?.includes(allPost?.userId?._id) || usercrr?._id === allPost?.userId?._id
//handleLikePost
const handleLikePost = async() => {
   const payload = {
    _id: allPost?._id
   }
   const response = await fetch("http://localhost:3000/api/post/like",
    {
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(payload)
    }
   )
   const like_data=await response.json()
   if(response.ok){
 
    setLikeData(like_data.data || []);
   }
    
}
//handleComment
const handleComment = () => {
    setOpenComment(prev => (!prev))
}
// fetchComment
const  fetchComment = async() => {
    const payload = {
        postId:allPost?._id
    }
    const response = await fetch("http://localhost:3000/api/post/comment/get-comment-for-post",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(payload)
    })
    const comment_data=await response.json();
    console.log("comment_data", comment_data);
    if(response.ok){
        console.log("Fetched comments:", comment_data.data?.comment);
        setCommentData(comment_data.data?.comment || []);
     
        
    }else{
        console.log("comment error");
        
    }
}
useEffect(() => {
    if (openComment) {
        fetchComment();
    }
}, [openComment])
//handleuploadComment
const handleuploadComment  = async() => {
    const payload = {
        description:comment,
        postId:allPost._id
    }
   if(comment){
    const response= await fetch("http://localhost:3000/api/post/comment",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(payload)
    })
    const com_data=await response.json();
    console.log("com_data",com_data);
    
    if(response.ok){
toast.success(com_data.msg);
setComment("")
fetchComment()
    }else{
        toast.error(com_data.error || com_data.msg)
    }
   }
}
  return (
<div className='bg-white p-4 my-6'>
<div className='flex gap-3 items-center justify-between'>
<div className='flex gap-3'>
        
<div className="w-[40px] h-[40px] rounded-full  overflow-hidden">
{
        allPost?.userId?.profile_pic ? (
<div className="w-[40px] h-[40px] rounded-full overflow-hidden">
<Image src={allPost?.userId?.profile_pic}
        alt="current user "
        width={40}
        height={40}
        className="rounded-full"
        />
 
</div>
        ):(
           <div className="w-[40px] h-[40px]  rounded-full overflow-hidden">
            <Image src={'/assets/icons/user.png'}
        alt="current user "
        width={40}
        height={40}
        />
 
           </div>
        )
    }


 
</div>
        
<div>
    <p className='font-bold'>
        {allPost?.userId?.firstName + " " + allPost?.userId?.lastName}
    </p>
    <p className='text-xs'>{allPost?.userId?.occupation}</p>
  
</div>
</div>
{
    !isDisplayAddFriend && (
        <div className='bg-white shadow flex justify-center items-center hover:bg-blue-200 p-2 rounded-full ' onClick={()=>handleAddFriend(allPost?.userId?._id)}>
    <Image
    src={"/assets/icons/addUser.png"}
    alt="addUser"
    height={25}
    width={25}
    />
</div>
    )
}

    </div>
    <p className='mt-3'>
        {allPost?.description}

    </p>
    <div className='w-full h-full'>
        {
        allPost.image  && (
            <Image
            src={allPost.image}
            alt="postImage"
            width={800}
            height={800}
            />
        )
        }
    </div>
            {/**like count & comment count  */}
    <div className='text-sm flex items-center justify-between mt-3'>
        {/**like count */}
        <div>
            {(likeData?.length === 0) ? ("you are first to like") : (likeData?.length + "Likes")}
        </div>
        {/**comment count */}
       
        <div>
            {commentData?.length ?? 0} comments
        </div>
    </div>
    <div className='p-[0.5px] bg-slate-200'></div>
  
    <div className='py-1 flex justify-between mt-2 gap-3'>
        {/*like**/}
        <div className='lg:flex hover:bg-gray-200 py-2 px-4 rounded-md items-center gap-2 cursor-pointer' onClick={handleLikePost}>
            
       {
        currentUserLikes ? (
            <Image
            src={"/assets/icons/like2.png"}
            alt="likeImage"
            width={20}
            height={20}
            />
        ):(
            <Image
            src={"/assets/icons/like3.png"}
            alt="likeImage"
            width={20}
            height={20}
            className="w-[18px] h-[18px]"
            />
        )
       }
            <p className='text-blue-800 font-semibold'>Like</p>
        </div>
        {/**comment**/}
        <div className='flex gap-2 hover:bg-gray-200 py-2 px-4 rounded-md items-center cursor-pointer hover:text-blue-800' onClick={handleComment}>
        <Image
            src={"/assets/icons/comment.png"}
            alt="CommentImage"
            width={20}
            height={20}
            />
               <p className='text-blue-800 font-semibold'>Comment</p>
        </div>
        {/**share **/}
         
    <div>
        <div className='flex gap-2 hover:bg-gray-200 py-2 px-4 rounded-md items-center cursor-pointer'>
            <Image
            src="/assets/icons/share.png"
            alt="share"
            width={20}
            height={20}
            />
            <p>Share</p>
        </div>
    </div>
    </div>
    {/***display all the comment */}
    {
    openComment && (
            <>
            <div className='p-4 bg-white  w-full lg:flex gap-1'>
<div className='flex items-center gap-4'>
{
        usercrr?.profile_pic ? (
<div className="w-[25px] h-[25px] rounded-full overflow-hidden">
<Image src={usercrr?.profile_pic}
        alt={usercrr.firstName}
        width={25}
        height={25}
        className="rounded-full"
        />
 
 </div>
        ):(
           <div className="w-[25px] h-[25px]  rounded-full overflow-hidden">
            <Image src={'/assets/icons/user.png'}
        alt="current user "
        width={25}
        height={25}
        />
 
           </div>
        )
    }
</div>
<div className='w-full'>
    <input type="text"
    onChange={(e)=>setComment(e.target.value)}
    value={comment}
     placeholder='type here...' className='bg-slate-100 rounded-full px-4 py-1 w-full outline-none'/>
</div>
<div>
    <button className='bg-blue-700 text-white text-sm hover:bg-blue-800 px-3 py-1 rounded-full' onClick={handleuploadComment}>Send</button>
</div>
            </div>
       {/****part2 */}
       <div>
       {
            commentData?.map((comm,index)=>{
                return(
          
                 
                        <div className='mt-5  p-2 border-b' key={index}>
                {/*part2.1**/}
            <div className='flex  flex-col mt-2 '>
<div className='flex gap-2'>
{
        (comm?.userId?.profile_pic) ? (
<div className="w-[25px] h-[25px] rounded-full overflow-hidden">
<Image src={comm?.userId?.profile_pic}
        alt={comm?.userId?.firstName}
        width={25}
        height={25}
        className="rounded-full"
        />
 
 </div>
        ):(
           <div className="w-[25px] h-[25px]  rounded-full overflow-hidden">
            <Image src={'/assets/icons/user.png'}
        alt="current user "
        width={25}
        height={25}
        />
 
           </div>
        )
    }
    <div>
        <div className='flex flex-col'>
            <p className='font-semibold text-sm'> {comm?.userId?.firstName} {comm?.userId?.lastName}</p>
            <p className='text-sm -mt-1'>{comm?.userId?.occupation}</p>
        </div>
       
    </div>
</div>
    <div className='text-sm py-1 px-2 ml-5 '>
    {comm?.description}
    </div>
</div>


            </div>
                  
                )
            
            })
        }



       </div>
      


        
                
            
        
       
            </>
        )

    }
   
    </div>
  )
}

export default PostData
















