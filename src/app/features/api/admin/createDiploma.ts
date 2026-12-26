"use server";

import { GetTokenFunc } from "@/app/actions/getTokenFunc/getTokenFunc";
import { CreateDiplomaResponse, DiplomaFormData  } from "../../diploma/types/diploma";

export  async function CreateDiploma(alldata:DiplomaFormData):Promise<CreateDiplomaResponse>{
    const tokenFunc = await GetTokenFunc()

    
    
    const ResponseCreateDiploma = await fetch(`https://exam-app.elevate-bootcamp.cloud/api/diplomas
` ,{
        method:"POST",
        body:JSON.stringify(alldata),
        headers:{
        'Content-Type': 'application/json' ,
        Authorization : `Bearer ${tokenFunc}`,
        }
    })
    const payload = await ResponseCreateDiploma.json()
            if (!ResponseCreateDiploma.ok || payload.success === false) {
      throw new Error(payload.message);
    }

    console.log(payload);
    console.log("ResponseCreateDiploma →", ResponseCreateDiploma.status, payload);
    return payload
}