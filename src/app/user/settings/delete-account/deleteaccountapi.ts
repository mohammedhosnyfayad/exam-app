import { GetTokenFunc } from "@/lib/getTokenFunc";

export async function DeleteAccountAPI() {
  const tokenFunc = await GetTokenFunc();

  const response = await fetch(`https://exam-app.elevate-bootcamp.cloud/api/users/account`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${tokenFunc}`,
    },
  });

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.message || "Failed to delete account");
  }

  return payload.message;
}