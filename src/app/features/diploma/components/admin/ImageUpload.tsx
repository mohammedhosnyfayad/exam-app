
"use client"
import { Upload } from "@/app/features/api/admin/uploadImage";
import { FileImage, CloudUpload , X } from "lucide-react";
import { UploadResponse } from "../../types/diploma";
import { useUploadImage } from "../../hooks/admin/useUploadImage";
import { useState } from 'react';
import { UseFormSetValue } from "react-hook-form";
import { DiplomaFormData  } from "../../types/diploma"; 
import { useRef } from "react";
type Props = {
  setValue: UseFormSetValue<DiplomaFormData >;
  onPendingChange: (value: boolean) => void;
  handleImageChange: (url: string) => void;
};

export default function ImageUpload({
  onPendingChange,
  handleImageChange,
}: Props) {    const { mutateAsync , isPending } = useUploadImage();
const [preview, setPreview] = useState<string | null>(null);
      async function handleUpload(file: File) {
            onPendingChange(isPending)


    const result = await mutateAsync(file);
    console.log("result" , result.payload.url);
        handleImageChange(result.payload.url) 
  }





  return (
<div className="flex flex-col gap-1.5">
  <label className="text-sm text-gray-800">Image</label>

  <div className={`relative flex min-h-[88px] items-center justify-center overflow-hidden border border-gray-200 ${preview ? "" : "px-4"}`}>

    {preview && !isPending ? (
      <>
        <img
          src={preview}
          alt="Preview"
          className="block h-auto w-50"
        />

        <button onClick={()=>{
          setPreview(null)
        }}
          type="button"
          className="absolute right-2 top-2 z-20 flex size-7 cursor-pointer items-center justify-center bg-white/90 text-gray-700"
        >
          <X className="size-4" strokeWidth={1.5} />
        </button>
      </>
    ) : (
      <>
        <FileImage
          className="absolute left-7 size-9 text-gray-200"
          strokeWidth={1}
        />

        <div className="flex items-center gap-2.5 text-sm text-gray-500">
          <CloudUpload className="size-5" strokeWidth={1.5} />

          <p>
            {isPending
              ? "Uploading image..."
              : <>
                  Drop an image here or{" "}
                  <span className="cursor-pointer text-blue-600">
                    select from your computer
                  </span>
                </>
            }
          </p>
        </div>
      </>
    )}

    <input 
      disabled={isPending}
      onChange={async (e) => {
        const file = e.target.files?.[0];

        if (file) {
          const imagePreview = URL.createObjectURL(file);
          setPreview(imagePreview);
          console.log("imagePreview" , imagePreview);
          

          await handleUpload(file);

        }
      }}
      type="file"
      accept="image/*"
      className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
    />

  </div>
</div>
  );
}
