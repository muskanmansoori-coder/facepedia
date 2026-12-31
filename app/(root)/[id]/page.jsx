"use client"
import Divider from '@/components/Divider';
import PostData from '@/components/PostData';
import handleAddRemoveFriends from '@/helpers/handleAddRemoveFriends';
import { useAuth } from '@/providers/provider';
import Image from 'next/image';
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';

const userProfileDetails = () => {
  const params = useParams();
  const[data,setData] = useState(null);
  const[friendsList, setFriendsList]= useState([])
  const {usercrr,currentUser}= useAuth();
  const[loading, setLoading] =useState(false)
  const[post, setPost]=useState([])
// fetchUserDetails
const  fetchUserDetails = async() =>{
  const payload = {
    userId:params.id
  }
  setLoading(true)
  const response = await fetch("http://localhost:3000/api/user-details",{
    method:"POST",
    headers:{
      "Content-Type" :"application/json"
    },
    body:JSON.stringify(payload)
  })
  const user_detals_data=await response.json()
  console.log('user_detals_data',user_detals_data);
  console.log("API DATA:", user_detals_data.data);
console.log("USER POSTS:", user_detals_data?.post);
  if(response.ok){
console.log("user-details ares find successfully");

setData(user_detals_data.data);
setPost(user_detals_data?.post || [])
setFriendsList(user_detals_data?.friends || []);
setLoading(false)
  }else{
console.log("user-details are not find");

  }
}


  useEffect(()=>{
    fetchUserDetails()
  },[])
  // handleAddFriend
  const handleAddFriend = async(friendId) => {
    const response= await handleAddRemoveFriends(friendId);
   currentUser();
    fetchUserDetails();
  
  }

  //isDisplayAddFriend
 const isDisplayAddFriend =usercrr?.friends?.includes(data?._id) || usercrr?._id === data?._id

  return (
   <div className='container mx-auto'>
<div className='mt-5 grid gap-10 lg:grid-cols-[1fr_300px]  items-start'>
  {/* user information and post */}
  <div className=''>
    {/*user information*/}
  <div className='bg-white p-4 ml-8'>
<div className='h-30 bg-slate-200 rounded mb-14'>
  <div className='bg-white h-36 w-36 rounded-full translate-x-8 translate-y-1/3 p-1 flex justify-center items-center'>
  {
        data?.profile_pic ? (
<div className="w-[135px] h-[135px] rounded-full overflow-hidden">
<Image src={data?.profile_pic}
        alt="current user "
        width={135}
        height={135}
        className="rounded-full"
        />
 
</div>
        ):(
           <div className="w-[135px] h-[135px]  rounded-full overflow-hidden">
            <Image src={'/assets/icons/user.png'}
        alt="current user "
        width={135}
        height={135}
        />
 
           </div>
        )
    }

  </div>
</div>
<p className='font-bold text-lg lg:text-2xl capitalize pt-4'>{data?.firstName +  " " + data?.lastName}</p>
<p className='text-base lg:text-lg'>{data?.occupation}</p>
<p className='text-base lg:text-lg'>{data?.email}</p>
{
!isDisplayAddFriend && (
<button className='bg-blue-800 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-full mt-2'  onClick={() => handleAddFriend(data?._id)}>Add Friend</button>
  )
}

  </div>
  {/*post*/}
  <div className='bg-white p-4 mt-6 ml-8'>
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
  </div>
  </div>

{/* friend list */}
{/** ads and friend list  **/}
<section className="bg-white rounded p-2 lg:sticky lg:top-20">
<h1 className="font-semibold">Friends List</h1>
<div>
  {
    friendsList.map((friend,index)=>{
      return(
        <div key={friend._id}>
<div  className="flex items-center gap-3 py-1">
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
   {
    loading && (
      <div className='fixed  top-0 bottom-0 right-0 left-0 bg-slate-500 bg-opacity-25 flex items-center justify-center'>
      <Image
      src={"/assets/icons/load.png"}
      alt="load"
      width={60}
      height={60}
      className='animate-spin'
      />
      </div>
    )
   }
   </div>
  
  )
}

export default userProfileDetails;
