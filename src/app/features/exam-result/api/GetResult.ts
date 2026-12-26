import { GetTokenFunc } from "@/app/actions/getTokenFunc/getTokenFunc";
import { ExamResultResponse, SubmitExamBody } from "../typs/typsResulte";

export  async function APIGetResult( alldata: SubmitExamBody): Promise<ExamResultResponse>{
    const tokenFunc = await GetTokenFunc()

    
    
    const ResponseAPIGetResult = await fetch(`https://exam-app.elevate-bootcamp.cloud/api/submissions` ,{
        method:"POST",
        body:JSON.stringify(alldata),
        headers:{
        'Content-Type': 'application/json' ,
        Authorization : `Bearer ${tokenFunc}`,
        }
    })
    const payload = await ResponseAPIGetResult.json()
            if (!ResponseAPIGetResult.ok || payload.success === false) {
      throw new Error(payload.message);
    }

    console.log(payload);
    console.log("ResponseUchangeEmail →", ResponseAPIGetResult.status, payload);
    return payload
}
