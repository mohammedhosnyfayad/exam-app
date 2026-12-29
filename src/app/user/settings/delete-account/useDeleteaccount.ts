"use client";

import { useMutation } from "@tanstack/react-query";
import { signOut } from "next-auth/react";
import { DeleteAccountAPI } from "./deleteaccountapi";

export function useDeleteAccount() {
  const { mutateAsync, isPending, isError, error, data } = useMutation({
    mutationFn: function () {
      return DeleteAccountAPI();
    },

    onSuccess: async function () {
      await signOut({
        callbackUrl: "/login",
      });
    },
  });

  return { mutateAsync, isPending, isError, error, data };
}