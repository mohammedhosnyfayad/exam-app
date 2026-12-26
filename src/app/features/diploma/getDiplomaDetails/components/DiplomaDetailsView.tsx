"use client"
import { ArrowRight, BookOpenCheck, ChevronLeft, CircleHelp, Timer } from "lucide-react";
import { ApigetDiplomaDetails } from "../api/ApiGetDiploma";
import useDiplomaDetails from "../hooks/useGetDiploma";
import Contentsidbar from "@/app/Sidebar/content";
import Link from "next/link";

export default function DiplomaDetailsView({id}:{id:string}) {

    const { data, isLoading } = useDiplomaDetails({id})
    console.log(data);

  return (
    <div className="flex min-h-screen">
      <Contentsidbar />
      <main className="min-h-screen w-full min-w-0 bg-white font-mono">
        {/* Breadcrumb */}
        <div className="break-words border-b border-gray-100 px-4 py-2 text-xs text-gray-400">
          Diplomas <span className="mx-1">/</span> {data?.payload.diploma.description} <span className="mx-1">/</span>{" "}
          <span className="text-blue-600">Exams</span>
        </div>

        <div className="p-2 sm:p-4">
          {/* Header */}
          <div className="flex gap-2">
            <Link
              href="/diplomas"
              className="flex w-9 shrink-0 items-center justify-center border border-blue-600 text-blue-600"
            >
              <ChevronLeft size={18} />
            </Link>
            <div className="flex min-w-0 flex-1 items-center gap-3 bg-blue-600 p-3 text-white sm:p-4">
              <BookOpenCheck className="size-7 shrink-0 sm:size-9" strokeWidth={1.5} />
              <h1 className="min-w-0 break-words font-sans text-lg font-semibold sm:text-2xl">
                {data?.payload.diploma.title}
              </h1>
            </div>
          </div>

          <div className="mt-4 bg-white sm:mt-6 sm:p-4">
            <div className="flex flex-col gap-4">
              {/* HTML */}
              {data?.payload.diploma.exams.map((exam) => {
                return (
                  <div
                    key={exam.id}
                    className="group relative flex gap-3 bg-blue-50 p-2 pb-12 hover:outline-dashed hover:outline-1 hover:outline-blue-200 sm:p-3 sm:pb-12 [@media(hover:hover)]:pb-3"
                  >
                    <div className="flex size-16 shrink-0 items-center justify-center border border-blue-300 bg-blue-100 sm:size-24">
                      <img src={exam.image} alt="HTML" className="size-10 object-contain sm:size-14" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                        <h2 className="min-w-0 break-words text-base font-semibold text-blue-600 sm:text-lg">
                          {exam.title}
                        </h2>
                        <div className="flex shrink-0 items-center gap-2 text-xs text-gray-800">
                          <span className="flex items-center gap-1"><CircleHelp size={14} /> {exam.questionsCount}</span>
                          <span className="text-gray-300">|</span>
                          <span className="flex items-center gap-1"><Timer size={14} /> {exam.duration}</span>
                        </div>
                      </div>
                      <p className="mt-1 break-words text-xs leading-4 text-gray-500">
                        {exam.description}
                        {/* <span className="cursor-pointer font-semibold text-gray-800">See More</span> */}
                      </p>
                    </div>
                    <Link
                      href={`/exam/${exam.id}`}
                      className="absolute bottom-2 right-2 flex items-center gap-3 bg-blue-600 px-3 py-1.5 text-xs text-white [@media(hover:hover)]:hidden [@media(hover:hover)]:group-hover:flex"
                    >
                      START <ArrowRight size={14} />
                    </Link>
                  </div>
                );
              })}
            </div>

            <p className="mt-4 text-center text-sm text-gray-600">End of list</p>
          </div>
        </div>
      </main>
    </div>  );
}