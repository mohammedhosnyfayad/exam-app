import { GetTokenFunc } from "@/app/actions/getTokenFunc/getTokenFunc";

export async function questionsActionsApiDelete(id: string) {
  const tokenFunc = await GetTokenFunc();

  const response = await fetch(
    `https://exam-app.elevate-bootcamp.cloud/api/questions/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${tokenFunc}`,
      },
    }
  );

  const payload = await response.json();

  if (!response.ok || payload.status === false) {
    throw new Error(payload.message || "Failed to delete question");
  }

  return payload;
}