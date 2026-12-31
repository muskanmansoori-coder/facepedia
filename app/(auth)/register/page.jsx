"use client"
import { useAuth } from '@/providers/provider'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useRef, useState } from 'react'
import toast from 'react-hot-toast'

function  Register() {
  const {currentUser}=useAuth()
  const [data, setDate]=useState({
    firstName:"",
    lastName:'',
    location:"",
    occupation:"",
    email:"",
    password:"",
    profile_pic:"",
  })
 const router= useRouter()
  const[loading, setLoading]=useState(false)
 const inputFileRef= useRef()
 //handleOpenFileUploader
 const handleOpenFileUploader = ()=>{
inputFileRef.current.click()
 }
 //handleUploadProfilePic
 const handleUploadProfilePic = (e) => {
const file= e.target.files[0]

setDate({
  ...data,
  profile_pic:file
})
 }
 console.log("dataaaaaa", data);
 
  //handleChange
  const handleChange = (e) => {
const name=e.target.name;
const value=e.target.value;

setDate({
  ...data,
  [name]:value
})
  }
  //handleSubmit
  const handleSubmit = async(e) => {
e.preventDefault();

const formData= new FormData();

formData.set("firstName", data.firstName);
formData.set("lastName", data.lastName);
formData.set("location", data.location);
formData.set("occupation", data.occupation);
formData.set("email", data.email);
formData.set("password", data.password);
formData.set("profile_pic", data.profile_pic);

const response =await fetch("http://localhost:3000/api/register",{
  method:"POST",
  body:formData
}) 
const regData = await response.json();
console.log("regData:", regData);
if(response.ok){
  toast.success( regData.msg || "registration successsfully");
  currentUser();
  router.push("/login")
}else{
  toast.error(regData.error || regData.msg)
}




  }
  return (
   <section className='container w-full mx-auto p-4 mt-5'>
 <div className='w-full max-w-md bg-white shadow border border-2 border-gray-300 p-4 mx-auto'>
       <p>Welcome to facepedia!</p>
       <form className='mt-4 grid gap-4' onSubmit={handleSubmit}>
       <div className='grid lg:grid-cols-2 gap-4'> 
        <div className='flex flex-col gap-1'>
        <label htmlFor='firstName'>First Name:</label>
        <input type="text" name="firstName" disabled={loading} placeholder='enter your firstName' value={data.firstName} onChange={handleChange} className='bg-slate-100 w-full py-2 px-2 focus:outline-blue-700 rounded' />
        </div>
        <div className='flex flex-col gap-1'>
        <label htmlFor='lastName'>Last Name:</label>
        <input type="text" name="lastName" disabled={loading} placeholder='enter your lastName' value={data.lastName} onChange={handleChange} className='bg-slate-100 w-full py-2 px-2 focus:outline-blue-700 rounded' />
        </div>
        </div>
        <div className='flex flex-col gap-1'>
        <label htmlFor='location'>Location:</label>
        <input type="text" name="location" disabled={loading} placeholder='enter your location' value={data.location} onChange={handleChange} className='bg-slate-100 w-full py-2 px-2 focus:outline-blue-700 rounded' />
        </div>

        <div className='flex flex-col gap-1'>
        <label htmlFor='occupation'>Occupation:</label>
        <input type="text" name="occupation" disabled={loading} placeholder='enter your occupation' value={data.occupation} onChange={handleChange} className='bg-slate-100 w-full py-2 px-2 focus:outline-blue-700 rounded' />
        </div>

        <div className='flex flex-col gap-1'>
        <label htmlFor='email'>Email:</label>
        <input type="text" name="email" autoComplete="off" disabled={loading} placeholder='enter your email' value={data.email} onChange={handleChange} className='bg-slate-100 w-full py-2 px-2 focus:outline-blue-700 rounded' />
        </div>

        <div className='flex flex-col gap-1'>
        <label htmlFor='password'>password:</label>
        <input type="password"  autoComplete="new-password" name="password" disabled={loading} placeholder='enter your password' value={data.password} onChange={handleChange} className='bg-slate-100 w-full py-2 px-2 focus:outline-blue-700 rounded' />
        </div>
      <div className='flex flex-col gap-2'>
<label htmlFor='profile_pic'>Profile Photo:</label>
<div className='h-14 bg-slate-100 flex justify-center i items-center cursor-pointer border hover:border-blue-700 ' onClick={handleOpenFileUploader}>
<input type="file" id="profile_pic" className='hidden' ref={inputFileRef} onChange={handleUploadProfilePic} />
{
  Boolean(data.profile_pic?.name) ?(
    <p>{data.profile_pic?.name}</p>
  ):(
    <div className='flex gap-3'>
<Image src="/images/upload.png" alt="upload" width={25} height={25} />
<p className='text-sm'>Upload profile image</p>
</div>
  )
}

</div>
      </div>
      <button className='bg-blue-700 hover:bg-blue-800 py-2 px-4 font-semibold text-white rounded'>Register</button>
      <div>
        <p>Already have account ? <Link href={'/login'} className='text-blue-700 hover:underline'>Login</Link></p>
      </div>
       </form>
    </div>
   </section>
  )
}

export default Register
