"use client"
import { headerNavLink } from "@/constants"
import { useAuth } from "@/providers/provider"

import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import toast from "react-hot-toast"

export const Header = () => {
  const {usercrr}=  useAuth();
   const path= usePathname();
   const[openUserMenu, setOpenUserMenu] = useState(false);
   const router=useRouter()

   const handleOpenClose = () => {
    setOpenUserMenu((prev) => !prev)
   }
   //handleUserLogout
   const handleUserLogout = async() => {
  const response = await fetch("/api/logout",{
    method:"GET",
  })
  const logoutdata=await response.json();
  if(response.ok){
    setOpenUserMenu(false);
toast.success("logout successfully");
router.push("/login")
  }
   }
    return(
        <>
    
        <header className= "w-full h-16 bg-white sticky z-40 shadow top-0">
    <div className="container  mx-auto h-full flex  items-center px-6 justify-between">

        <div className="grid grid-cols-2 items-center ">
<div>
    <Image src="/images/faceLogo.png" width={150} height={64} alt="logo" />
</div>
{/** search input */}
<div className="w-full  items-center gap-2 border bg-slate-100 px-1 rounded hidden lg:flex">
  <input
    type="text"
    placeholder="search here..."
    className="w-full max-w-52  bg-slate-100 py-1 px-2 outline-none"
  />


  <Image
    src="/images/search.png"
    alt="search"
    width={20}
    height={20}
    
  />

</div>
    </div>

   <div className="flex items-center gap-10 h-full">
     {/**navbar */}
     <nav className="flex items-center gap-10 h-full">
        {
            headerNavLink.map((navlink, index)=>{
                const isActive =
  navlink.route === "/" ? path === "/" : path === navlink.route || path.startsWith(navlink.route + "/");
return(
    <Link 
    key={index} href={navlink.route} 
    className={`flex flex-col justify-center items-center gap-1 h-full px-4 ${isActive && `bg-slate-100`}`}>
        <Image 
        src={navlink.iconUrl}
        width={25}
        height={25}
        alt={navlink.label}
         className="w-[25px] h-auto"
        />
        <p className="text-sm">{navlink.label}</p>
    </Link>
)
            })
        }
    </nav>
  
    <div>
          {/** current user login image */}
    <div className="flex flex-col justify-center items-center cursor-pointer relative">
       <div onClick={handleOpenClose} className="flex flex-col justify-center items-center">
        {
        usercrr?.profile_pic ? (
            
<>
<Image src={usercrr?.profile_pic}
        alt="current user "
        width={28}
        height={28}
        className="rounded-full"
        />
 <p className="text-sm">Me</p>
</>
       
 
        ):(
           <>
            <Image src={'/assets/icons/user.png'}
        alt="current user "
        width={28}
        height={28}
        />
        <p className="text-sm">Me</p>
           </>
        )
    }
       
       </div>
     
        {
            openUserMenu && (
                <div className="shadow absolute right-0 top-14 min-w-56 p-4 rounded bg-white">
<div className="font-semibold text-center flex flex-col justify-center items-center">
{
        usercrr?.profile_pic ? (
<div className="w-[50px] h-[50px] rounded-full overflow-hidden">
<Image src={usercrr?.profile_pic}
        alt="current user "
        width={50}
        height={50}
        className="rounded-full object-cover"
        />
  
</div>
        ):(
           <div className="w-[50px] h-[50px] rounded-full overflow-hidden">
            <Image src={'/assets/icons/user.png'}
        alt="current user "
        width={50}
        height={50}
               className="rounded-full object-cover"
        />

           </div>
        )
    }
<p className="text-lg">{usercrr?.firstName + " " + usercrr?.lastName}</p>

<p className="text-sm">{usercrr?.occupation}</p>
</div>
<div className="p-[0.5px] my-1 bg-slate-200"></div>
<button className="bg-orange-500 text-white  py-1 w-full" onClick={handleUserLogout}>Logout</button>
        </div>
            )
        }

    </div>

    </div>
    </div>

    </div>
  
        </header>
        </>
    )
}