"use client"
import { useQuery } from "@tanstack/react-query";
import { GetallExams } from "../api/getallexams";
import { ExamsResponse } from './../typs/typs';

export default function useAllExams(page: number, limit: number) {
  const {data , isLoading} = useQuery<ExamsResponse>({
    queryKey: ["AllExams" , page, limit],
    queryFn:() =>  GetallExams(page, limit)
  });
  return {
data , isLoading
  }
}