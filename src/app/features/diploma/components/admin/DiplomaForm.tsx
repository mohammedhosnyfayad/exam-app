"use client"
import {
  GraduationCap,
  BookOpenText,
  UserRound,
  Logs,
  FolderCode,
  EllipsisVertical,
  X,
  Save,
  FileImage,
  CloudUpload,
} from "lucide-react";
import Link from "next/link";
import ImageUpload from "./ImageUpload";
import { useForm  , UseFormSetValue } from "react-hook-form";
import { useEffect, useState } from "react";
import type { DiplomaFormData } from "../../types/diploma";import { CreateDiploma } from "@/app/features/api/admin/createDiploma";
import { useDiplomaImage } from "../../hooks/admin/useUploadImage";
import { useDiplomaForm } from "../../hooks/admin/useDiplomaForm";
import AsideBar from "./AsideBar";
import { DiplomaActionsHooks } from "./DiplomaActions/hooks/DiplomaActionsHooks";
import useDiplomaDetails from "../../getDiplomaDetails/hooks/useGetDiploma";
type Props = {
  mode: "create" | "edit";
  id: string;
};


  
export const instant = false;
export default function AddDiplomaPage({mode , id}:Props) {
   console.log(id);
        const [PendingChange , setPendingChange] = useState(false)

    const {register , handleSubmit , setValue  , formState: { isValid }  ,reset} = useForm<DiplomaFormData>({
    defaultValues:{
      title:"",
      description:"", 
      image: "",
    },
    mode:"onChange"
  })
  register("image", { required: true });
    const { mutateAsync, isError, isPending} = DiplomaActionsHooks();
  const {isLoading , data:DiplomaDetails} =  useDiplomaDetails({
    id,
     enabled: mode === "edit",
  })

  console.log(DiplomaDetails);
  useEffect(() => {
  if (mode === "edit" && DiplomaDetails) {
    reset({
      title: DiplomaDetails.payload.diploma.title,
      description: DiplomaDetails.payload.diploma.description,
      image: DiplomaDetails.payload.diploma.image,
    });
  }
}, [DiplomaDetails, reset]);

async function handeldata(DataCreateDiplomaPage: DiplomaFormData) {
      console.log(DataCreateDiplomaPage);
    if (mode === "edit") {
  const datamutateAsync = await mutateAsync({ id, alldata: DataCreateDiplomaPage });
      console.log("datamutateAsync" ,datamutateAsync);
      
  
} else {
  CreateDiploma(DataCreateDiplomaPage);
}
    
     reset()
  }

const setValueImg = useDiplomaImage(setValue)


const {onPendingChange , pendingChange} = useDiplomaForm()
  return (
    <div className="flex min-h-screen bg-gray-100 font-mono">
      <AsideBar/>
<form onSubmit={handleSubmit(handeldata)} className="min-w-0 flex-1">
  <div className="flex items-center gap-2 border-b border-gray-100 bg-white px-4 py-3.5 text-sm">
    <span className="text-gray-400">Diplomas</span>
    <span className="text-gray-400">/</span>
    <span className="text-blue-600">Add New Diploma</span>
  </div>

  <div className="flex justify-end gap-2.5 bg-white px-6 py-4">
   <Link href="/admin/getdiplomas" className="flex h-10 items-center gap-2 bg-gray-200 px-4 text-sm text-gray-800">
  <X className="size-4" />
  Cancel
</Link>
<button
  disabled={!isValid || PendingChange}
  type="submit"
  className={`flex h-10 items-center gap-2 px-4 text-sm text-white transition-colors ${
    !isValid || PendingChange
      ? "bg-emerald-500/30 cursor-not-allowed"
      : "bg-emerald-500 cursor-pointer"
  }`}
>
  <Save className="size-4" />
  Save
</button>  </div>

  <div className="p-6">
    <div className="bg-white">
      <h2 className="bg-blue-600 px-4 py-2.5 text-sm font-medium text-white">
        Diploma Information
      </h2>

{isLoading ? (
  <p>Loading...</p>
) : (
  <div className="flex flex-col gap-4 p-4">
    <ImageUpload
      handleImageChange={setValueImg.handleImageChange}
      onPendingChange={onPendingChange}
      setValue={setValue}
    />

    <div className="flex flex-col gap-1.5">
      <label htmlFor="title" className="text-sm text-gray-800">Title</label>
      <input
        {...register("title", { required: true })}
        id="title"
        type="text"
        className="h-[46px] border border-gray-200 px-4 text-sm outline-none"
      />
    </div>

    <div className="flex flex-col gap-1.5">
      <label htmlFor="description" className="text-sm text-gray-800">Description</label>
      <textarea
        {...register("description", { required: true })}
        id="description"
        className="h-32 resize-none border border-gray-200 p-4 text-sm outline-none"
      />
    </div>
  </div>
)}    </div>
  </div>
</form>    </div>
  );
}