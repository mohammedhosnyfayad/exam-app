"use server"

import { GetTokenFunc } from "@/app/actions/getTokenFunc/getTokenFunc";

export async function DiplomaActionsApiDelete(id:string) {
    const tokenFunc = await GetTokenFunc()

    
    
    const ResponseDiplomaActionsApiDelete = await fetch(`https://exam-app.elevate-bootcamp.cloud/api/diplomas/${id}` ,{
        method:"DELETE",
        headers:{
        'Content-Type': 'application/json' ,
        Authorization : `Bearer ${tokenFunc}`,
        }
    })
    const payload = await ResponseDiplomaActionsApiDelete.json()
            if (!ResponseDiplomaActionsApiDelete.ok || payload.success === false) {
      throw new Error(payload.message);
    }

    return payload
}

