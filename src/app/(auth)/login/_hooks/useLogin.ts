import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";

import type { LoginData } from "../types";

export function useLogin() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function login(data: LoginData) {
    const result = await signIn("credentials", { ...data, redirect: false });

    if (result?.ok) {
      router.push("/diplomas");
    } else {
      setError("Username or password is incorrect.");
    }
  }

  return { login, error };
}