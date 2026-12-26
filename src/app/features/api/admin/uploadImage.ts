"use server"
import { GetTokenFunc } from "@/app/actions/getTokenFunc/getTokenFunc";

export  async function Upload(file :File){
    const tokenFunc = await GetTokenFunc()

    const formData = new FormData();

        formData.append(`image`, file)
    const ResponseUpload = await fetch(`https://exam-app.elevate-bootcamp.cloud/api/upload` ,{
        
        method:"POST",
        body:formData,
        headers:{
        Authorization : `Bearer ${tokenFunc}`,
        }
    })
    console.log(`${process.env.API}/api/upload`);
    const payload = await ResponseUpload.json()
    //         if (!ResponseUpload.ok || payload.success === false) {
    //   throw new Error(payload.message);
    // }

    console.log(payload);
    console.log("ResponseUchanResponseUploadgeEmail →", ResponseUpload.status, payload);
    return payload
}
