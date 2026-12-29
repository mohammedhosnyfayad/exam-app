"use client"
import { useQuery } from "@tanstack/react-query";
import { DiplomaResponse } from "../types/diploma";
import { getDiplomas } from "../../api/getDiplomas";

export default function useDiplomas(
  page: number,
  limit: number,
  sortBy?: string,
  sortOrder?: string,
  immutable?: boolean,
  search?: string
) {
  const { data, isLoading } = useQuery<DiplomaResponse>({
    queryKey: ["Diplomas", page, limit, sortBy, sortOrder , immutable ,search],
    queryFn: () => getDiplomas(page, limit, sortBy, sortOrder,immutable , search)
  });

  return {
    data,
    isLoading
  };
}