"use client";
import Contentsidbar from "@/app/Sidebar/content";
import { ChevronLeft, ChevronRight, CircleHelp } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import useExam from "../hooks/UseExam";
import { AnswersForm } from "../typs/typsExam";
import { APIGetResult } from "../../exam-result/api/GetResult";
import ResultsPage from "../../exam-result/components/exam-result";
import { ExamResultResponse } from "../../exam-result/typs/typsResulte";
import { useRouter } from "next/navigation";

export default function QuestionsPage({ id }: { id: string }) {
  const router = useRouter();

  const key = `exam-${id}`;
  const [ready, setReady] = useState(false);
  const [questionIndex, setquestionIndex] = useState(0);
  const [startedAt, setStartedAt] = useState("");
  const [result, setResult] = useState<ExamResultResponse | null>(null);
  const { data, isLoading } = useExam({ id });
  const { register, handleSubmit, reset, watch } = useForm();
  const savedAnswers = watch();
const [time, setTime] = useState(300);
  useEffect(() => {
    const saved = JSON.parse(sessionStorage.getItem(key) ?? "{}");
    setStartedAt(saved.startedAt ?? new Date().toISOString());
    setquestionIndex(saved.questionIndex ?? 0);
    setResult(saved.result ?? null);
    reset(saved.answers ?? {});
    setReady(true);
  }, [key, reset]);

  useEffect(() => {
    if (!ready) return;
    sessionStorage.setItem(
      key,
      JSON.stringify({ startedAt, questionIndex, result, answers: savedAnswers })
    );
  });

  const questions = data?.payload.questions ?? [];
  const question = questions[questionIndex];
  const isLast = questionIndex === questions.length - 1;

  async function handeanswer(dataanswer: AnswersForm) {
    const answers = Object.entries(dataanswer)
      .filter(([, answerId]) => answerId)
      .map(([questionId, answerId]) => ({ questionId, answerId }));

    const body = { examId: id, answers, startedAt };

    const api = await APIGetResult(body);
    console.log("result", api);
    setResult(api);
  }

  function restart() {
    sessionStorage.removeItem(key);
    window.location.reload();
  }





useEffect(function () {
  if (time === 0) {
    if (!isLast) {
      setquestionIndex(function (prev) {
        return prev + 1;
      });
      setTime(300);
    }
    return;
  }

  const timer = setInterval(function () {
    setTime(function (prev) {
      return prev - 1;
    });
  }, 1000);

  return function () {
    clearInterval(timer);
  };
}, [time, isLast]);
  return (
    <div className="flex min-h-screen">
      <Contentsidbar />

      <form onSubmit={handleSubmit(handeanswer)} className="flex-1 bg-gray-50 font-mono">
        {/* Breadcrumb */}
        <div className="border-b border-gray-100 bg-white px-4 py-3 text-xs text-gray-400">
          Diplomas <span className="mx-1">/</span> Frontend Development <span className="mx-1">/</span>{" "}
          <span className="text-blue-600">CSS Exam</span>
        </div>

        <div className="p-4">
          {/* Header */}
          <div className="flex gap-2">
       <button
  type="button"
  onClick={() => router.back()}
  className="flex w-9 shrink-0 items-center justify-center border border-blue-600 bg-white text-blue-600"
>
  <ChevronLeft size={18} />
</button>
            <div className="flex flex-1 items-center gap-3 bg-blue-600 p-4 text-white">
              <CircleHelp size={36} strokeWidth={1.5} />
              <h1 className="font-sans text-2xl font-semibold">CSS Exam Questions</h1>
            </div>
          </div>

          <div className="mt-4 bg-white p-5">
            {!ready || isLoading ? (
              <p className="text-sm text-gray-500">Loading...</p>
            ) : result ? (
              <ResultsPage result={result} onRestart={restart} />
            ) : !question ? (
              <p className="text-sm text-gray-500">No questions</p>
            ) : (
              <>
                {/* Progress + Timer */}
                <div className="flex items-center gap-5">
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-sm text-gray-700">
                      <span>Frontend Development - CSS Quiz</span>
                      <span className="text-xs text-gray-500">
                        Question <span className="font-bold text-blue-600">{questionIndex + 1}</span> of {questions.length}
                      </span>
                    </div>
                    <div className="mt-2 h-3 w-full bg-blue-50">
                      <div
                        className="h-full bg-blue-600"
                        style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="border-l border-gray-100 pl-5">
                    <div className="flex size-14 items-center justify-center rounded-full bg-[conic-gradient(#155dfc_80%,#dbeafe_0)]">
                      <div className="flex size-10 items-center justify-center rounded-full bg-white text-xs text-gray-800">
              {String(Math.floor(time / 60)).padStart(2, "0")}:
{String(time % 60).padStart(2, "0")}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Question */}
                <h2 className="mt-6 text-xl font-semibold text-blue-600">{question.text}</h2>

                {/* Answers */}
                <div className="mt-3 flex flex-col gap-2.5">
                  {question.answers.map((answer) => (
                    <label key={answer.id} className="flex cursor-pointer items-center gap-2.5 bg-gray-50 p-4 text-xs text-gray-800 hover:bg-gray-100">
                      <input required {...register(question.id , {
                        required:true
                      })} value={answer.id} type="radio" className="size-4 accent-blue-600" />
                      {answer.text}
                    </label>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-5 flex gap-2.5">
                  <button
                    type="button"
                    disabled={questionIndex === 0}
                    onClick={() => setquestionIndex(questionIndex - 1)}
                    className="flex flex-1 items-center justify-center gap-2 bg-gray-200 py-3 text-xs text-gray-800 disabled:cursor-not-allowed disabled:text-gray-400"
                  >
                    <ChevronLeft size={16} /> Previous
                  </button>
                  <button
                    type="button"
                    disabled={isLast}
                    onClick={() => setquestionIndex(questionIndex + 1)}
                    className="flex flex-1 items-center justify-center gap-2 bg-blue-600 py-3 text-xs text-white disabled:opacity-50"
                  >
                    Next <ChevronRight size={16} />
                  </button>
                </div>

                {isLast && (
                  <button type="submit" className="mt-4 flex w-full items-center justify-center gap-2 bg-blue-600 py-3 text-xs text-white">
                    Show Result
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}