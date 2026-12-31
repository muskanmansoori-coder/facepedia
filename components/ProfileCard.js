"use client"
import { useAuth } from "@/providers/provider"
import Image from "next/image"
import Link from "next/link";

export const ProfileCard = ({friends =[]}) => {

   const profileViews=0;
   const profileImpressions=0;
   const {usercrr}= useAuth()
    return(
    <div className="p-4">
<div className="bg-slate-200 h-16 mb-10">
<div className="w-16 h-16 rounded-full  bg-white mx-auto translate-y-8 shadow-md">
{
        usercrr?.profile_pic ? (
<div className="w-[64px] h-[64px] rounded-full overflow-hidden">
<Image src={usercrr?.profile_pic}
        alt="current user "
        width={64}
        height={64}
        className="rounded-full"
        />
 
</div>
        ):(
           <div className="w-[64px] h-[64px]  rounded-full overflow-hidden">
            <Image src={'/assets/icons/user.png'}
        alt="current user "
        width={64}
        height={64}
        />
 
           </div>
        )
    }

</div>
</div>

<div className="text-center">
<p className="font-bold text-lg">{usercrr?.firstName + " " + usercrr?.lastName}</p>
<p className="text-sm">{usercrr?.occupation}</p>
</div>
<div className="p-[0.5px] bg-sky-200 my-2"></div>
{/**locaton */}
<div>
    <div className="flex items-center gap-3">
<Image
src={"/assets/icons/location.png"}
width={20}
height={20}
alt="location"
/>
<p>{usercrr?.location}</p>
    </div>
    <Link href={'/find-friends'} className="flex items-center gap-3">
<Image
src={"/assets/icons/users.png"}
width={20}
height={20}
alt="location"
/>
<p className="hover:underline hover:text-blue-700">Friends <span className="text-xs">({friends.length})</span></p>
    </Link>
</div>
{/**  profileViews profileimpression*/}
<div className="grid gap-1">
<div className="flex justify-between items-center gap-4">
    <p>Profile Views</p>
    <p>{usercrr?.profileViews}</p>
</div>
<div className="flex justify-between items-center gap-4">
    <p>Profile Imressions</p>
    <p>{usercrr?.profileImpressions}</p>
</div>
</div>
    </div>
    )
}