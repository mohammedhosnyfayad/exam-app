"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { questionsActionsApiBulkCreate, questionsActionsApiCreate, questionsActionsApiCreateByExamId } from "../api/QuestionAddApi";
import { BulkQuestionCreateType, QuestionCreateByExamIdType, QuestionCreateType } from "../typs/typs";

export function useQuestionsHooksCreate() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutateAsync, isError, isPending } = useMutation({
    mutationFn: function (alldata: QuestionCreateType) {
      return questionsActionsApiCreate(alldata);
    },

    onSuccess: function () {
      queryClient.invalidateQueries({
        queryKey: ["questions"],
      });

      router.push("/admin/getExam");
    },
  });

  return { mutateAsync, isError, isPending };
}

export function useQuestionsHooksCreateByExamId() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutateAsync, isError, isPending } = useMutation({
    mutationFn: function ({
      alldata,
      id,
    }: {
      alldata: QuestionCreateByExamIdType;
      id: string;
    }) {
      return questionsActionsApiCreateByExamId(alldata, id);
    },

    onSuccess: function () {
      queryClient.invalidateQueries({
        queryKey: ["questions"],
      });

      router.push("/admin/getExam");
    },
  });

  return { mutateAsync, isError, isPending };
}




export function useQuestionsHooksBulkCreate() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutateAsync, isError, isPending } = useMutation({
    mutationFn: function ({
      alldata,
      examId,
    }: {
      alldata: BulkQuestionCreateType;
      examId: string;
    }) {
      return questionsActionsApiBulkCreate(alldata, examId);
    },

    onSuccess: function () {
      queryClient.invalidateQueries({
        queryKey: ["questions"],
      });

      router.push("/admin/getExam");
    },
  });

  return { mutateAsync, isError, isPending };
}