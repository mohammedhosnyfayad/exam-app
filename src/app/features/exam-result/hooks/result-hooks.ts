"use client"
import { useMutation } from "@tanstack/react-query";
import { APIGetResult } from "../api/GetResult";
import { ExamResultResponse, SubmitExamBody } from "../typs/typsResulte";

export function useResulte(){
  const {mutateAsync , isPending} =  useMutation<ExamResultResponse , Error, SubmitExamBody>({
        mutationFn: APIGetResult
    })
    return {
mutateAsync , isPending
    }
}