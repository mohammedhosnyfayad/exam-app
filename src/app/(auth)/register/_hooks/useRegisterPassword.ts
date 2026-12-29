import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import type { Dispatch, SetStateAction } from "react";

import { RegsData } from "@/app/actions/stepOneEmailVer";

import type { PasswordData, RegisterState } from "../types";

export function useRegisterPassword(
  state: RegisterState,
  email: string,
  setBackMessage: Dispatch<SetStateAction<string>>,
  gonext: (step: number) => void,
) {
  const router = useRouter();

  const { mutate } = useMutation({
    mutationFn: (data: PasswordData) => {
      const payload = {
        ...state,
        email,
        password: data.password,
        confirmPassword: data.confirmPassword,
      };

      return RegsData(payload);
    },
    onSuccess: () => {
      router.push("/login");
    },
    onError: (Er) => {
      setBackMessage(Er.message);
      gonext(0);
    },
  });

  return { submit: mutate };
}