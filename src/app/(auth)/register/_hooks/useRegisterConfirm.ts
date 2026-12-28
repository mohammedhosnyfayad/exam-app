import { useMutation } from "@tanstack/react-query";

import EmailVerApi, { ConfirmEmail } from "@/app/actions/stepOneEmailVer";

import type { ConfirmEmailData } from "../types";

export function useRegisterConfirm(email: string, onSuccess: () => void) {
  const { mutate, error } = useMutation({
    mutationFn: (data: ConfirmEmailData) => ConfirmEmail(data),
    onSuccess: () => onSuccess(),
  });

  async function resendCode() {
    try {
      await EmailVerApi(email);
    } catch {
      return;
    }
  }

  return { confirmCode: mutate, resendCode, error };
}