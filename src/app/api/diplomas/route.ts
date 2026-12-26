import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export  async function GET(req:NextRequest){
    console.log("req" , req);
      const { searchParams } = new URL(req.url);

  const page = searchParams.get("page") || "1";
  const limit = searchParams.get("limit") || "12";

    const token = await getToken({req:req}) 
    if(!token){
        return NextResponse.json({message:"Unauthorized" , code:401})
    }
    console.log("Full Token:", token);
console.log("API Token:", token?.token);
    const Responseprofile = await fetch(`https://exam-app.elevate-bootcamp.cloud/api/diplomas?page=${page}&limit=${limit}` ,{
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

    console.log(payload);
    console.log("Responseprofile →", Responseprofile.status, payload);
    return NextResponse.json(payload)
}
