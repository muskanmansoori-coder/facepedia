"use cluent"
import { useAuth } from '@/providers/provider'
import Image from 'next/image'
import React, { useRef, useState } from 'react'
import Divider from "@/components/Divider.jsx"
import toast from 'react-hot-toast'

function UploadPost({fetchPost}) {
    const {usercrr}= useAuth()
    const inputFileRef=useRef()
    const[loading, setLoading]=useState(false)
    const[data, setData] =useState({
        description:"",
        image:""
    })
    //handleChange 
     const handleChange = (e) =>{
        const value=e.target.value;
        const name=e.target.name;

        setData({
            ...data,
            [name] : value,
        })
     }
     console.log("uploadData", data);
     
     //handleOpenFileExplore
     const handleOpenFileExplore = () => {
        inputFileRef.current.click()
     }
     //handleUploadFile
     const handleUploadFile = (e) => {
        const file = e.target.files[0];
      
        if (file) {
          setData({
            ...data,
            image: file
          });
        }
      };
      //handleClearUpload
      const handleClearUpload = (e) => {
setData({
    ...data,
    image:"",
})
      }
      //handlePost
      const handlePost  = async(e) => {
e.preventDefault()

if(!data.description.trim()){
    toast.error("Please type something.....")
    return
}


const formData = new FormData();

formData.append("description", data.description);

if (data.image) {
    formData.append("image", data.image);
}
setLoading(true)
const res=await fetch("http://localhost:3000/api/upload-post",{
    method:"POST",
    body:formData
})
const uploda_Data=await res.json();
console.log("uploading_data",uploda_Data);

if(res.ok){
    toast.success(uploda_Data.msg || "upload successfully" )
    setLoading(false)
    setData({
        description:"",
        image:''
    })
    fetchPost();
}else{
    toast.error("uploading error")
}
      }
  return (
    <>

    <div className='bg-white p-4'>
    <div className='flex gap-4 items-center'>
    {
        usercrr?.profile_pic ? (
<div className="w-[50px] h-[50px] rounded-full overflow-hidden">
<Image src={usercrr?.profile_pic}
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
   <div className='w-full'>
   <textarea 
    name="description"
    value={data.description}
    onChange={handleChange}
    type="" placeholder='type here...' className='bg-slate-100 px-4 py-2 w-full outline-none rounded resize-none' />

    {
        data?.image && (
<div className='bg-slate-100 border text-center px-4 py-2   relative'>
    <div className='cursor-pointer  w-5  h-5 text-sm bg-white rounded-full hover:text-red-600  absolute right-0 top-0' onClick={handleClearUpload}>
X
    </div>
 {data?.image?.name}
</div>
        )
    }
 

   </div>
    </div>

    <Divider/>
    <div className='lg:flex justify-between items-center'>
        <div className='flex items-center gap-2 cursor-pointer' onClick={handleOpenFileExplore}>

    
      <Image
      src={"/assets/icons/image.png"}
      alt="img"
      height={20}
      width={20}
      />
      <p className='hover:text-blue-700'>Image</p>
      
    

<input type="file"  className='hidden' ref={inputFileRef} onChange={handleUploadFile} />
        </div>
        <button onClick={handlePost} className='bg-blue-700 px-4 py-1 text-white rounded-full'>Post</button>
    </div>

    </div>




    {/***loading */}
    {
        loading && (
            <div className='fixed backdrop-blur-sm top-0 left-0 bottom-0 w-full h-full flex  justify-center items-center'>
                Loading...
            </div>
        )
    }

</>
  )
}

export default UploadPost
