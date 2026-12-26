import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { GetQuestionById, questionsActionsApiUpdate } from "../api/QuestionEditapi";

import { useRouter } from "next/navigation";

export function useQuestionsHooksUpdate() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutateAsync, isPending, isError, error } = useMutation({
    mutationFn: function ({
      id,
      alldata,
    }: {
      id: string;
      alldata: {
        text: string;
        answers: {
          text: string;
          isCorrect: boolean;
        }[];
      };
    }) {
      return questionsActionsApiUpdate(id, alldata);
    },

    onSuccess: function () {
      queryClient.invalidateQueries({
        queryKey: ["questions"],
      });
            router.back();

    },
  });

  return { mutateAsync, isPending, isError, error };
}



export function useGetQuestionById(id: string) {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["question", id],
    queryFn: function () {
      return GetQuestionById(id);
    },
    enabled: !!id,
  });

  return { data, isLoading, isError, error };
}