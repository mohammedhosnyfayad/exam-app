"use server"

import { GetTokenFunc } from "@/app/actions/getTokenFunc/getTokenFunc";
import { DiplomaDetailsResponse, DiplomaFormData } from "@/app/features/diploma/types/diploma";

export async function DiplomaActionsApiEdit({
  id,
  alldata,
}: {
  id: string;
  alldata: DiplomaFormData;
}): Promise<DiplomaDetailsResponse> {
    const tokenFunc = await GetTokenFunc()

    
    
    const ResponseUchangeEmail = await fetch(`https://exam-app.elevate-bootcamp.cloud/api/diplomas/${id}` ,{
        method:"PUT",
        body:JSON.stringify(alldata),
        headers:{
        'Content-Type': 'application/json' ,
        Authorization : `Bearer ${tokenFunc}`,
        }
    })
    const payload = await ResponseUchangeEmail.json()
            if (!ResponseUchangeEmail.ok || payload.success === false) {
      throw new Error(payload.message);
    }

    console.log(payload);
    console.log("ResponseUchangeEmail →", ResponseUchangeEmail.status, payload);
    return payload
}

