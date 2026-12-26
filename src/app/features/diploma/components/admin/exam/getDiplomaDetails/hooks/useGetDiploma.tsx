"use client"
import { useQuery } from "@tanstack/react-query";
import {  ApigetExamsDetails } from "../api/ApiGetExam";
import { ExamDetailsResponse } from "../typs";

type Props = {
  id: string;
  enabled?: boolean;

};

export default function useExamDetails({ id, enabled = true }: Props) {
  const { data, isLoading } = useQuery<ExamDetailsResponse>({
    queryKey: ["Exams", id],
    queryFn: () => ApigetExamsDetails({ id }),
        enabled: !!id && enabled,

  });

  return { data, isLoading };
}