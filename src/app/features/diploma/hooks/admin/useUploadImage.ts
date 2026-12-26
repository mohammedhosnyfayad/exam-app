"use client"
import { Upload } from "@/app/features/api/admin/uploadImage";
import { useMutation } from "@tanstack/react-query";
import {  DiplomaFormData, UploadResponse } from "../../types/diploma";
import { UseFormSetValue } from "react-hook-form";

export  function useUploadImage() {
    const {isPending , mutate , mutateAsync} = useMutation<UploadResponse , Error, File>({
        mutationFn: Upload
    })

    return {
        mutate , isPending , mutateAsync
    }
}


export function useDiplomaImage(setValue: UseFormSetValue<DiplomaFormData>) {
  function handleImageChange(url: string) {
    setValue("image", url, {
      shouldValidate: true,
    });
  }

  return { handleImageChange };
}