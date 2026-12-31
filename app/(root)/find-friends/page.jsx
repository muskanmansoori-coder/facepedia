"use client"
import handleAddRemoveFriends from '@/helpers/handleAddRemoveFriends';
import { useAuth } from '@/providers/provider';
import Image from 'next/image';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

function Friends() {
  const[allusers,setAllusers]=useState([]);
 const {usercrr, currentUser} = useAuth();

  //fetchAllUser
  const fetchAllUser = async() => {
  
try {
  const response = await fetch("http://localhost:3000/api/all-users",{
    method:"GET",
    headers:{
      "Content-Type":"application/json"
    }
  })
  const all_users_data= await response.json();
  console.log("all_users_data", all_users_data);
  
  if(response.ok){
console.log("allusers are find successfully!");
const friendList = usercrr?.friends || []

const removeFriends = (all_users_data.data || []).filter(userDetails => !friendList.includes(userDetails?._id))
const removeCurrentUser=removeFriends.filter(userDetails => userDetails?._id !== usercrr?._id)
setAllusers(removeCurrentUser)
  }else{
toast.error()
  }
} catch (error) {
  console.log(error);
  
}
  }
  useEffect(() => {
    if (usercrr?._id) {
      fetchAllUser();
    }
  }, [usercrr?._id, usercrr?.friends]);
  const handleAddFriend = async(friendId)=>{
    const response =await handleAddRemoveFriends(friendId);
    //fetchCurrentUserDetails();
    currentUser();
   fetchAllUser()
if (response) {
 toast(response.message || response.msg || "Success");
}
  }
  return (
 <div className='container mx-auto p-4'>
<h3 className='font-semibold text-lg'>Find <span className='text-orange-500 font-extrabold'>New</span> Friends</h3>
<div className='flex flex-wrap gap-4'>
  {
    allusers.map((user,index)=>{
      return(
        <div key={index} className='bg-white p-4 shadow-2xl rounded-md mt-2 flex justify-center items-center flex-col gap-1 min-w-[180px]  min-h-[180px]'>
            {
        user?.profile_pic ? (
<div className="w-[50px] h-[50px] rounded-full overflow-hidden">
<Image src={user?.profile_pic}
        alt="current user "
        width={45}
        height={45}
        className="rounded-full"
        />
 
</div>
        ):(
           <div className="w-[50px] h-[50px]  rounded-full overflow-hidden">
            <Image src={'/assets/icons/user.png'}
        alt="current user "
        width={50}
        height={50}
        />
 
           </div>
        )
    }
    <p className='text-lg font-medium capitalize my-0'>{user?.firstName + " " + user?.lastName}</p>
    <p className='text-xs my-0 mt-2'>{user?.occupation}</p>
    <button className='bg-blue-800 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm mt-2' onClick={()=>handleAddFriend(user?._id)}>Add Friend</button>
        </div>
      )
    })
  }
</div>

 </div>
  )
}

export default Friends
