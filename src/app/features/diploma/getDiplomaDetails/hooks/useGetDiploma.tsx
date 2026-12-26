"use client"
import { useQuery } from "@tanstack/react-query";
import { DiplomaDetailsResponse } from "../../types/diploma";
import { ApigetDiplomaDetails } from "../api/ApiGetDiploma";

type Props = {
  id: string;
  enabled?: boolean;

};

export default function useDiplomaDetails({ id, enabled = true }: Props) {
  const { data, isLoading } = useQuery<DiplomaDetailsResponse>({
    queryKey: ["Diplomas", id],
    queryFn: () => ApigetDiplomaDetails({ id }),
        enabled: !!id && enabled,
  });

  return { data, isLoading };
}