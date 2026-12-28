import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { PasswordResetApi } from "@/app/actions/stepOneEmailVer";

export function useForgotPassword() {
  const router = useRouter();

  const { mutate } = useMutation({
    mutationFn: PasswordResetApi,
    onSuccess: (_data, variables) => {
      router.push(`/forgot-password/reset-link-sent?email=${encodeURIComponent(variables.email)}`);
    },
  });

  return { sendResetPassword: mutate };
}
