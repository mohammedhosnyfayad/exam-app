"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ExamActionsApiDelete } from "../api/apiDeleteExam";
import { ExamDetailsResponse } from "../../EditExam/typeEditExam";

export function useDeleteExam() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutateAsync, isError, isPending } = useMutation<
    ExamDetailsResponse,
    Error,
    string
  >({
    mutationFn: (id) => ExamActionsApiDelete(id),

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ["exams", id],
      });

      router.push("/admin/getExam");
    },
  });

  return { mutateAsync, isError, isPending };
}