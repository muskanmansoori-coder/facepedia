"use client"
import Divider from "@/components/Divider";
import PostData from "@/components/PostData";
import { ProfileCard } from "@/components/ProfileCard";
import UploadPost from "@/components/UploadPost";
import handleAddRemoveFriends from "@/helpers/handleAddRemoveFriends";
import { useAuth } from "@/providers/provider";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const Home = () => {
  const {usercrr,currentUser}= useAuth()
  const[post, setPost]= useState([]);
  const[friendsList, setFriendsList]= useState([])
  //fetchPost
  const fetchPost = async() => {
try {
  const response = await fetch("http://localhost:3000/api/post",{
    method:"GET",
    headers:{
      "Content-Type":"application/json"
    },
  })
  const post_Data=await response.json();
  console.log("post_Data",post_Data);
  if(response.ok){
   
    setPost(post_Data.data)

  }else{
    toast.error(post_Data.msg || post_Data.error);
   
  }
  
} catch (error) {
  console.log("fetchPost", error);
  
}
  }

  //fetchFriendList
 const fetchFriendsList = async() => {
try {
  const response= await fetch("http://localhost:3000/api/friends",{
    method:"GET",
    headers:{
      "Content-Type":"application/json"
    },
  })
  const friendslist_data = await response.json();
  console.log("friendslist_data",friendslist_data);
  
  if(response.ok){
console.log("friends are fins successfull");
setFriendsList(friendslist_data.data)
  }else{
console.log("something went wrong during friendsList");

  }
} catch (error) {
  console.log(error);
  
}
 }
  useEffect(()=>{
   
    fetchPost();
    fetchFriendsList()
   
  },[]);
     {/*const handleAddFriend =async(friendId) => {
 const response=await handleAddRemoveFriends(friendId);

    currentUser();
    fetchFriendsList()
    toast(response.message)
      }
    */}
    const handleAddFriend = async (friendId) => {
      if (!friendId || friendId === usercrr?._id) {
        toast.error("You cannot add yourself as a friend");
        return;
      }
    
      const response = await handleAddRemoveFriends(friendId);
    
      if (response?.success) {
        toast.success(response.msg || response.message || "Friend added successfully");
        await currentUser();
        await fetchFriendsList();
      } else {
        toast.error(response?.msg || response?.message || "Failed to add friend");
      }
    };

  return(
   <div className="container mx-auto p-4 grid grid-cols-[280px_1fr_280px] gap-7 h-full items-start">
{/** current user profile **/}
<section className="bg-white rounded p-2 lg:sticky lg:top-20 ">
<ProfileCard
   const friends={usercrr?.friends || []}
/>
</section>

{/** cupload post and see post **/}
<section className=" rounded p-2 flex flex-col gap-2">
<div>
<UploadPost fetchPost={fetchPost} />
</div>
<div>
  {/**post**/}
{
  post.map((allPost)=>{
    return(
      <PostData allPost={allPost} key={allPost._id} handleAddFriend={handleAddFriend} />
    )
  })
}
</div>
</section>

{/** ads and friend list  **/}
<section className="bg-white rounded p-2 lg:sticky lg:top-20">
<h1 className="font-semibold">Friends List</h1>
<div>
  {
    friendsList.map((friend,index)=>{
      return(
        <div key={friend._id}>
<div  className="flex items-center justify-between gap-3 py-1">
{
        friend?.profile_pic ? (
<div className="w-[40px] h-[40px] rounded-full overflow-hidden">
<Image src={friend?.profile_pic}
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
    <div>
    <p className="font-semibold">{friend.firstName + " " + friend.lastName}</p>
    <p className="text-xs">{friend.occupation}</p>
    </div>
    <button className='border-blue-700 text-blue-700 border rounded-full hover:text-white hover:bg-blue-800 text-sm px-4 py-2' onClick={()=>handleAddFriend(friend._id)}>Unfriend</button>
</div>
<Divider/>
</div>


      )
    })
  }
</div>
</section>
   </div>
  )
}
export default Home;