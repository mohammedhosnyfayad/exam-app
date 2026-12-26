"use server"

import { GetTokenFunc } from "@/app/actions/getTokenFunc/getTokenFunc";
import { DataExamEditType } from "../../../exam/ExamActions/EditExam/typeEditExam";
import { BulkQuestionCreateType, QuestionCreateByExamIdType, QuestionCreateType } from "../typs/typs";

export async function questionsActionsApiCreate(alldata: QuestionCreateType) {
  const tokenFunc = await GetTokenFunc();

  const response = await fetch(
    `https://exam-app.elevate-bootcamp.cloud/api/questions`,
    {
      method: "POST",
      body: JSON.stringify(alldata),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenFunc}`,
      },
    }
  );
console.log(JSON.stringify(alldata, null, 2));
const payload = await response.json();
  if (!response.ok || payload.success === false) {
      console.log("CREATE EXAM ERROR:", JSON.stringify(payload, null, 2));

    throw new Error(payload.message || "Failed to update exam");
  }

  return payload;
}
//-----------------------------




export async function questionsActionsApiCreateByExamId(  alldata: QuestionCreateByExamIdType,
  id: string
) {
  const tokenFunc = await GetTokenFunc();

  const response = await fetch(
    `https://exam-app.elevate-bootcamp.cloud/api/questions/exam/${id}`,
    {
      method: "POST",
      body: JSON.stringify(alldata),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenFunc}`,
      },
    }
  );
console.log(JSON.stringify(alldata, null, 2));
const payload = await response.json();
  if (!response.ok || payload.success === false) {
      console.log("CREATE EXAM ERROR:", JSON.stringify(payload, null, 2));

    throw new Error(payload.message || "Failed to update exam");
  }

  return payload;
}



export async function questionsActionsApiBulkCreate(
  alldata: BulkQuestionCreateType,
  examId: string
) {
  const tokenFunc = await GetTokenFunc();

  const response = await fetch(
    `https://exam-app.elevate-bootcamp.cloud/api/questions/exam/${examId}/bulk`,
    {
      method: "POST",
      body: JSON.stringify(alldata),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenFunc}`,
      },
    }
  );

  const payload = await response.json();

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || "Failed to create questions");
  }

  return payload;
}