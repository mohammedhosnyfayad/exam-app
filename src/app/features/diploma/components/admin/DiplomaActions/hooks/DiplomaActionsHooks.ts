"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DiplomaActionsApiEdit } from "../api/DiplomaActionsAPI";
import {
  DiplomaDetailsResponse,
  DiplomaFormData,
} from "@/app/features/diploma/types/diploma";

export function DiplomaActionsHooks() {
  const queryClient = useQueryClient();

  const { mutateAsync, isError, isPending } = useMutation<
    DiplomaDetailsResponse,
    Error,
    {
      id: string;
      alldata: DiplomaFormData;
    }
  >({
    mutationFn: ({ id, alldata }) =>
      DiplomaActionsApiEdit({ id, alldata }),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["Diplomas", variables.id],
      });
    },
  });

  return { mutateAsync, isError, isPending };
}