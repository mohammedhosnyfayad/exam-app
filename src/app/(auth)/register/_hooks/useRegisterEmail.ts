import { useMutation } from "@tanstack/react-query";

import EmailVerApi from "@/app/actions/stepOneEmailVer";

export function useRegisterEmail(onSuccess: () => void) {
  const { mutate, error } = useMutation({
    mutationFn: EmailVerApi,
    onSuccess: () => onSuccess(),
  });

  return { sendEmail: mutate, error };
}