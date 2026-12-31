"use client"

import toast from "react-hot-toast";

const { createContext, useContext, useEffect, useState } = require("react");

export const AuthContext=createContext();

export const AuthProvider = ({children}) => {
    const[usercrr, setUsercrr]=useState(null)
    //  currentUser
    const   currentUser = async() => {
try {
   const res= await fetch("http://localhost:3000/api/current-user",{
    method:"GET",
    credentials: "include",
    headers:{
        "Content-Type":"application/json"
    }
   }) 
   const userDData=await res.json();
   console.log("userDData", userDData);
   
   if(res.ok){
    console.log("user data is find successfully");
    setUsercrr(userDData.data)
   }else{
    toast.error(userDData.error || userDData.msg)
   }
} catch (error) {
   console.log(error);
   
    }
}
    useEffect(()=>{
        currentUser();
            },[])
  return(
   
    <AuthContext.Provider value={{usercrr, currentUser}}>
    {children}
        </AuthContext.Provider>
  )

    }   
   
    


export const useAuth = () => {
    const useContextValue= useContext(AuthContext);

    if(!useContextValue){
        throw new Error("useAuth is used outside of provide")
    }
    return useContextValue;
}

    