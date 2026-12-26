import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export  async function GET(req:NextRequest){
    
    const token = await getToken({req:req}) 
    if(!token){
        return NextResponse.json({message:"Unauthorized" , code:401})
    }
    const Responseprofile = await fetch(`https://exam-app.elevate-bootcamp.cloud/api/submissions?page=1&limit=50` ,{
        method:"GET",

        headers:{
        'Content-Type': 'application/json' ,
         Authorization: `Bearer ${token.token}`
        },
       
    })
    const payload = await Responseprofile.json()
            if (!Responseprofile.ok || payload.success === false) {
     NextResponse.json({message:"Unauthorized" , code:401})
    }

    return NextResponse.json(payload)
}
