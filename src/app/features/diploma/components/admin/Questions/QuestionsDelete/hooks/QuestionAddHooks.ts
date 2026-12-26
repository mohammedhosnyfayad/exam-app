import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { questionsActionsApiDelete } from "../api/QuestionEditapi";

export function useQuestionsHooksDelete() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutateAsync, isError, isPending } = useMutation({
    mutationFn: function (id: string) {
      return questionsActionsApiDelete(id);
    },

    onSuccess: function () {
      queryClient.invalidateQueries({
        queryKey: ["questions"],
      });


    },
  });

  return { mutateAsync, isError, isPending };
}