"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DiplomaDetailsResponse } from "@/app/features/diploma/types/diploma";
import { DiplomaActionsApiDelete } from "../api/api";

export function useDiplomaActionsDelete() {
  const queryClient = useQueryClient();

const { mutateAsync, isError, isPending, variables } = useMutation({
  mutationFn: (id: string) =>
    DiplomaActionsApiDelete(id),

  onSuccess: () => {
  queryClient.invalidateQueries({
    queryKey: ["Diplomas"],
  });
  },
});

return { mutateAsync, isError, isPending, variables }}