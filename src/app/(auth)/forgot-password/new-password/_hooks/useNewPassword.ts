import { useRouter } from "next/navigation";

import { NewpasswordApi } from "@/app/actions/stepOneEmailVer";
import type { NewPasswordData } from "../types";

export function useNewPassword() {
  const router = useRouter();

  async function resetPassword(data: NewPasswordData) {
    const response = await NewpasswordApi(data);

    if (response.status === true) {
      router.push("/login");
    }
  }

  return { resetPassword };
}
