"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ExamActionsApiCreate } from "../api/apiCreateExam";
import {
  DataExamEditType,
  ExamDetailsResponse,
} from "../../EditExam/typeEditExam";

export function useExamActionsHooksCreate() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutateAsync, isError, isPending } = useMutation<
    ExamDetailsResponse,
    Error,
    DataExamEditType
  >({
    mutationFn: function (alldata) {
      return ExamActionsApiCreate(alldata);
    },

    onSuccess: function () {
      queryClient.invalidateQueries({
        queryKey: ["exams"],
      });

      router.push("/admin/getExam");
    },
  });

  return { mutateAsync, isError, isPending };
}