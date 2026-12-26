"use client"
import useExam from "@/app/features/exam/hooks/UseExam";
import AsideBar from "../../../../AsideBar";
import Link from "next/link";

import {
  ChevronDown,
  Download,
  Ellipsis,
  ExternalLink,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import useExamDetails from "../../../getDiplomaDetails/hooks/useGetDiploma";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import useDiplomas from "@/app/features/diploma/hooks/useDiplomas";
import { useUploadImage } from "@/app/features/diploma/hooks/admin/useUploadImage";
import { ExamActionsHooks } from "../hooks/useEditExam";
import { DataExamEditType } from "../typeEditExam";
import { useExamActionsHooksCreate } from "../../CreateExam/hooks/useCreateExam";
import { useQuestionsHooksCreateByExamId } from "../../../../Questions/QuestionAdd/hooks/QuestionAddHooks";
import { useQuestionsHooksDelete } from "../../../../Questions/QuestionsDelete/hooks/QuestionAddHooks";


type Prop = {
  id:string,
  mode:string
}
export default function ExamActions({id , mode}:Prop) {
 const [Perv , setprev] = useState<string>("")
const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const { data: getdata, isLoading } = useExam({
  id,
  enabled: mode === "edit",
});
console.log("getdata" , getdata);

const { mutateAsync: deleteQuestion } = useQuestionsHooksDelete();    
  const DatauseDiplomas = useDiplomas(1, 30)
  console.log(DatauseDiplomas);
  
  const {mutateAsync , isPending} = useUploadImage()
  const {mutateAsync:createExam } = useExamActionsHooksCreate()
  const {mutateAsync:dataAsync , isPending:Pending} = ExamActionsHooks()
 const { data: datauseExamDetails, isLoading: Loading } =
  useExamDetails({
    id,
    enabled: mode === "edit",
  });
  
  console.log("datauseExamDetails" , datauseExamDetails);
  const Router = useRouter()
  const exam = datauseExamDetails?.payload?.exam


   const { register, handleSubmit ,formState: { isDirty } , setValue , reset } = useForm({
  values:  mode === "edit" && exam
    ? {
          title: exam.title,
          description: exam.description,
          image: exam.image,
          duration: exam.duration,
          diplomaId: exam.diplomaId,
        }
      : {
          title: "",
          description: "",
          image: "",
          duration: 0,
          diplomaId: "",
          
        },
});

async function handedata(dataSub: DataExamEditType) {
  console.log(dataSub);

  if (mode === "edit") {
    const datamutateAsyncResp = await dataAsync({
      id: id,
      alldata: dataSub,
    });

    console.log("datamutateAsyncResp", datamutateAsyncResp);
  } else {
    const DatauseCreateExam = await createExam(dataSub);

    console.log("DatauseCreateExam", DatauseCreateExam);

    reset();
    setprev("");
  }
}





  return (
    <div className="flex min-h-screen">
      <AsideBar />

<main className="min-w-0 flex-1 bg-gray-100 font-mono text-gray-800">
  {/* Breadcrumb */}
  <div className="border-b border-gray-200 bg-white px-4 py-2.5 text-[10px] text-gray-400">
    {datauseExamDetails?.payload.exam.title}{" "}
    <span className="text-blue-600">Edit</span>
  </div>

  {/* Title + actions */}
  <div className="flex items-center justify-between bg-white px-4 py-3">
    <div>
      <h2 className="text-xs font-semibold text-gray-900">
        {datauseExamDetails?.payload.exam.title}
      </h2>
      <p className="mt-0.5 flex items-center gap-1 text-[9px] text-gray-400">
        Diploma:{" "}
        <span className="flex items-center gap-1 text-blue-600 underline">
          {datauseExamDetails?.payload.exam.diploma.title}
          <ExternalLink className="size-2.5" />
        </span>
      </p>
    </div>

    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => Router.back()}
        className="flex items-center gap-1.5 bg-gray-200 px-4 py-2 text-[10px] text-gray-700"
      >
        <X className="size-3" /> Cancel
      </button>

<button
  disabled={!isDirty || isPending}
  type="submit"
  form="exam-form"
  className="flex items-center gap-1.5 bg-emerald-500 px-4 py-2 text-[10px] text-white hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-emerald-500"
>
  <Save className="size-3" /> Save
</button>  
  </div>
  </div>

  {/* Exam Information */}
  <form id="exam-form" onSubmit={handleSubmit(handedata)}>
    <section className="m-3 bg-white">
      <div className="bg-blue-600 px-3 py-2 text-[10px] font-medium text-white">
        Exam Information
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-4 p-3">
        <div>
          <label className="text-[9px] text-gray-500">Title</label>
          <input
            {...register("title")}
            type="text"
            className="mt-1 w-full border border-gray-200 px-2 py-2 text-[10px] outline-none"
          />
        </div>

        <div>
          <label className="text-[9px] text-gray-500">Diploma</label>
          <div className="relative mt-1">
      <select
  {...register("diplomaId", {
    required:true
  })}
  className="w-full appearance-none border border-gray-200 bg-white px-2 py-2 text-[10px] outline-none"
>
  <option disabled   value="">Select Diploma</option>
  {DatauseDiplomas.data?.payload.data.map((diploma) => (
    <option key={diploma.id} value={diploma.id}>
      {diploma.title}
    </option>
  ))}
</select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3 -translate-y-1/2 text-gray-500" />
          </div>
        </div>

        <div className="flex flex-col gap-4">
<div>
  <label className="text-[9px] text-gray-500">Image</label>

<div className="relative size-[52px] shrink-0">
  <img
    src={Perv || datauseExamDetails?.payload.exam.image || ""}
    alt=""
    className="size-full object-cover"
  />

  {isPending && (
    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
      <div className="size-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
    </div>
  )}
</div>

<input
  type="file"
  accept="image/*"
  disabled={isPending}
  onChange={async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";

    setprev(URL.createObjectURL(file));

    const res = await mutateAsync(file); // ده لازم يكون بتاع useUploadImage
    console.log("upload →", res);

    if (res?.payload?.url) {
      setValue("image", res.payload.url, { shouldDirty: true });
    }
  }}
  className="mt-1 w-full border border-gray-200 bg-gray-50 p-1.5 text-[10px] text-gray-700 file:mr-3 file:border-0 file:bg-gray-200 file:px-3 file:py-2 file:text-[9px] file:text-gray-700"
/>


</div>
          <div>
            <label className="text-[9px] text-gray-500">Duration (min)</label>
            <input
              {...register("duration", { valueAsNumber: true, required: true, min: 1 })}
              type="number"
              className="mt-1 w-full border border-gray-200 px-2 py-2 text-[10px] outline-none"
            />
          </div>
        </div>

        <div>
          <label className="text-[9px] text-gray-500">Description</label>
          <textarea
            {...register("description")}
            className="mt-1 h-[72px] w-full resize-none border border-gray-200 px-2 py-2 text-[10px] outline-none"
          />
        </div>
      </div>
    </section>
  </form>

  {/* Exam Questions */}
  <section className="m-3 bg-white">
    <div className="flex items-center justify-between bg-blue-600 px-3 py-2 text-[10px] font-medium text-white">
      <span>Exam Questions</span>
<Link href={`/admin/question/createquestionID/${id}`} className="flex items-center gap-1">
  <Plus className="size-3" /> Add Questions2
</Link>    </div>

    <table className="w-full text-left">
      <thead className="bg-gray-100 text-[9px] text-gray-600">
        <tr>
          <th className="px-3 py-2 font-medium">Title</th>
          <th className="px-3 py-2" />
        </tr>
      </thead>

      <tbody>
        {isLoading ? (
          Array.from({ length: 5 }).map(function (_, index) {
            return (
              <tr key={index} className="animate-pulse border-b border-gray-100">
                <td className="px-3 py-3">
                  <div className="h-3 w-3/4 rounded bg-gray-200" />
                </td>
                <td className="px-3 py-3 text-right">
                  <div className="ml-auto h-6 w-8 rounded bg-gray-200" />
                </td>
              </tr>
            );
          })
        ) : (
          getdata?.payload.questions?.map(function (question) {
            return (
<tr key={question.id} className="border-b border-gray-100">
  <td className="px-3 py-3 text-[10px]">{question.text}</td>

  <td className="px-3 py-3 text-right">
    <div
      className="relative inline-block"
      onBlur={function (e) {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setOpenMenuId(null);
        }
      }}
    >
      <button
        type="button"
        aria-label="Question actions"
        onClick={function (e) {
          e.currentTarget.focus();
          setOpenMenuId(openMenuId === question.id ? null : question.id);
        }}
        className="bg-gray-200 px-2 py-1 text-gray-700"
      >
        <Ellipsis className="size-3" />
      </button>

      {openMenuId === question.id && (
        <div className="absolute right-0 top-full z-50 mt-1 w-28 border border-gray-200 bg-white shadow-md">
          <Link
            href={`/admin/question/${question.id}`}
            className="block px-3 py-2 text-left text-xs hover:bg-gray-100"
          >
            View
          </Link>
          <Link
            href={`/admin/question/editquestion/${question.id}`}
            className="block px-3 py-2 text-left text-xs hover:bg-gray-100"
          >
            Edit
          </Link>
          <button
            type="button"
onClick={function () {
  setOpenMenuId(null);
  deleteQuestion(question.id);
}}            className="block w-full px-3 py-2 text-left text-xs text-red-600 hover:bg-gray-100"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  </td>
</tr>           );
          })
        )}
      </tbody>
    </table>
  </section>
</main>    </div>
  );
}