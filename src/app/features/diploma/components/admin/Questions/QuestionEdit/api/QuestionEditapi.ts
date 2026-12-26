import { GetTokenFunc } from "@/app/actions/getTokenFunc/getTokenFunc";

export async function questionsActionsApiUpdate(
  id: string,
  alldata: {
    text: string;
    answers: {
      text: string;
      isCorrect: boolean;
    }[];
  }
) {
  const tokenFunc = await GetTokenFunc();

  const response = await fetch(
    `https://exam-app.elevate-bootcamp.cloud/api/questions/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenFunc}`,
      },
      body: JSON.stringify(alldata),
    }
  );

  const payload = await response.json();

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || "Failed to update question");
  }

  return payload;
}



export async function GetQuestionById(id: string) {
  const tokenFunc = await GetTokenFunc();

  const response = await fetch(
    `https://exam-app.elevate-bootcamp.cloud/api/questions/${id}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${tokenFunc}`,
      },
    }
  );

  const payload = await response.json();

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || "Failed to get question");
  }

  return payload;
}