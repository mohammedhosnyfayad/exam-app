"use server"

import { GetTokenFunc } from "@/app/actions/getTokenFunc/getTokenFunc";

export async function ExamActionsApiEdit({
  id,
  alldata,
}: {
  id: string;
  alldata: {
    title: string;
    description: string;
    image: string;
    duration: number;
    diplomaId: string;
  };
}) {
  const tokenFunc = await GetTokenFunc();

  const response = await fetch(
    `https://exam-app.elevate-bootcamp.cloud/api/exams/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(alldata),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenFunc}`,
      },
    }
  );

const payload = await response.json();
console.log("edit →", response.url, response.status);
console.log("sent →", alldata);
console.log("got →", payload);
  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || "Failed to update exam");
  }

  return payload;
}