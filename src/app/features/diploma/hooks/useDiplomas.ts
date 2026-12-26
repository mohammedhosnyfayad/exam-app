"use client"
import { useQuery } from "@tanstack/react-query";
import { DiplomaResponse } from "../types/diploma";
import { getDiplomas } from "../../api/getDiplomas";

export default function useDiplomas(page: number, limit: number) {
  const {data , isLoading} = useQuery<DiplomaResponse>({
    queryKey: ["Diplomas" , page, limit],
    queryFn:() =>  getDiplomas(page, limit)
  });
  return {
data , isLoading
  }
}