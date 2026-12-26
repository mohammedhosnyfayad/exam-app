"use client";

import { useQuery } from "@tanstack/react-query";
import { ApigetExam } from "../api/APIexam";
import { ExamQuestionsResponse } from "../typs/typsExam";

export default function useExam({
  id,
  enabled = true,
}: {
  id: string;
  enabled?: boolean;
}) {
  const { data, isLoading, error } = useQuery<ExamQuestionsResponse>({
    queryKey: ["exams", id],
    queryFn: () => ApigetExam({ id }),
    enabled: enabled && !!id,
  });

  return { data, isLoading, error };
}