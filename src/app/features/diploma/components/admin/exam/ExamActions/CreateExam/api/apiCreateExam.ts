"use server"

import { GetTokenFunc } from "@/app/actions/getTokenFunc/getTokenFunc";
import { DataExamEditType } from "../../EditExam/typeEditExam";

export async function ExamActionsApiCreate(alldata: DataExamEditType) {
  const tokenFunc = await GetTokenFunc();

  const response = await fetch(
    `https://exam-app.elevate-bootcamp.cloud/api/exams`,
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

    throw new Error(payload.message || "Failed to update exam");
  }

  return payload;
}