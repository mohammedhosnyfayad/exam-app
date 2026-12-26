"use client";
import { useRouter } from "next/navigation";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DiplomaDetailsResponse } from "@/app/features/diploma/types/diploma";
import { ExamActionsApiEdit } from "../api/apiEditExam";
import { DataExamEditType, ExamDetailsResponse } from "../typeEditExam";

export function ExamActionsHooks() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutateAsync, isError, isPending } = useMutation<ExamDetailsResponse, Error, {
  id: string;
  alldata: DataExamEditType;
}>({
   mutationFn: ({ id, alldata }: { id: string; alldata: DataExamEditType }) =>
      ExamActionsApiEdit({ id, alldata }),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["exams", variables.id],
      });
      router.push("/admin/getExam");
    },
  });

  return { mutateAsync, isError, isPending };
}