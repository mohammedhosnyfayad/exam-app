"use client"
import Link from "next/link";
import {
  Check,
  CheckCheck,
  ChevronDown,
  CopyPlus,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import {
  QuestionSchema,
  BulkQuestionSchema,
} from "../Schema/Schema";
import AsideBar from "../../../AsideBar";
import { useFieldArray, useForm  ,Resolver } from "react-hook-form";
import { Suspense, useState , useEffect  } from "react";
import {
  useQuestionsHooksCreate,
  useQuestionsHooksCreateByExamId,
  useQuestionsHooksBulkCreate,
} from "../hooks/QuestionAddHooks";
import useExam from "@/app/features/exam/hooks/UseExam";
import { useRouter } from "next/navigation";
import useAllExams from "../../../exam/Hooks/useExams";
import { zodResolver } from "@hookform/resolvers/zod";
import { QuestionCreateType } from "../typs/typs";
import useExamDetails from "../../../exam/getDiplomaDetails/hooks/useGetDiploma";
import { useGetQuestionById, useQuestionsHooksUpdate } from "../../QuestionEdit/hooks/QuestionEditHooks";
type AnswerType = {
  text: string;
  isCorrect: boolean;
};
type FormType = {
  text: string;
  examId: string;
  answers: AnswerType[];
  questions: {
    text: string;
    answers: AnswerType[];
  }[];
};

type Props = {
  id: string;
  mode: string;

};

export default function ViewPage(props: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-100" />}>
      <QuestionForm {...props} />
    </Suspense>
  );
}

function QuestionForm({ id, mode }: Props) {
  const [isAdded, setIsAdded] = useState(false);
  const [active, setActive] = useState(0);
  const { mutateAsync } = useQuestionsHooksCreate();
const {
  mutateAsync: mutateAsyncBulk,
  isPending: isPendingBulk,
} = useQuestionsHooksBulkCreate();
  const [valueanswer, setvalueanswer] = useState<string>("");
    const {mutateAsync:mutateAsyncByExamId} = useQuestionsHooksCreateByExamId()
  const [isBulk, setIsBulk] = useState(false);
      const {data:dataQuestionById ,isLoading:LoadingQuestionById} =  useGetQuestionById(id)
        const { mutateAsync: updateQuestion } = useQuestionsHooksUpdate();
  const {data:DatauseAllExams} = useAllExams(1, 50)
  const { data:datauseExam, isLoading } = useExamDetails({id});
const [serverError, setServerError] = useState("");
  
const router = useRouter();
const {
  register,
  handleSubmit,
  watch,
  control,
  setValue,
  reset,
  formState: { errors },
} = useForm<FormType>({
resolver: zodResolver(
  isBulk ? BulkQuestionSchema : QuestionSchema
) as unknown as Resolver<FormType>,

  defaultValues: {
    answers: [],
    text: "",
    examId: mode === "exam" ? id : "",
    questions: [{ text: "", answers: [] }],
  },
});


useEffect(() => {
  const question = dataQuestionById?.payload?.question;
  if (!question) return;

  reset({
    text: question.text,
    examId: question.examId,
    answers: question.answers.map((a: AnswerType) => ({
      text: a.text,
      isCorrect: a.isCorrect,
    })),
    questions: [{ text: "", answers: [] }],
  });
}, [dataQuestionById, reset]);


  const { fields, append, remove   } = useFieldArray({
  control,
  name: "questions",
  shouldUnregister: false,

});

const answersPath = isBulk
  ? (`questions.${active}.answers` as const)
  : "answers";

const Currentanswer = watch(answersPath) || [];

function addanswer() {
  const answersPath = isBulk
    ? `questions.${active}.answers` as const
    : "answers";

  setValue(
    answersPath,
    [
      ...Currentanswer,
      {
        text: valueanswer,
        isCorrect: false,
      },
    ],
    { shouldDirty: true }
  );

  setvalueanswer("");
}


async function handeldata(data: FormType) {
  setServerError("");

  try {
    if (id) {
      await updateQuestion({
        id: id,
        alldata: { text: data.text, answers: data.answers },
      });
      return;
    }

    if (isBulk) {
      const examId = mode === "exam" ? id : data.examId;

      await mutateAsyncBulk({
        examId,
        alldata: { questions: data.questions },
      });
    } else if (mode === "exam") {
      const { examId, questions, ...questionData } = data;

      await mutateAsyncByExamId({ alldata: questionData, id });
    } else {
      const { questions, ...questionData } = data;

      await mutateAsync(questionData);
    }

    reset();
    setActive(0);
    setIsAdded(false);
    setvalueanswer("");
  } catch (error) {
    setServerError(
      error instanceof Error ? error.message : "Something went wrong"
    );
  }
}

const headline = (
  <div>
    <label htmlFor="headline" className="mb-1.5 block text-base text-gray-800">
      Question Headline
    </label>
    <input
      {...register("text")}
      id="headline"
      type="text"
      className="h-[46px] w-full border border-gray-200 px-2.5 text-sm outline-none focus:border-blue-600"
    />
{isBulk
  ? errors.questions?.[active]?.text?.message
  : errors.text?.message}  </div>
);

return (
  <div className="flex min-h-screen bg-gray-100 font-mono">
    <AsideBar />

    <main className="min-w-0 flex-1">
      <form onSubmit={handleSubmit(handeldata)}>
        {/* Breadcrumb */}
        <nav className="flex min-h-14 flex-wrap items-center gap-2 border-b border-gray-200 bg-white pl-3 pr-14 text-sm sm:pl-4 lg:min-h-11 lg:pr-4">
          <Link href="/exams" className="text-gray-400">
            Exams
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-blue-600">Create New Question</span>
        </nav>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-3 py-3 sm:px-6 sm:py-[18px]">
          <button
            type="button"
            onClick={function () {
              setIsBulk(!isBulk);
            }}
            className={`flex h-10 w-full items-center justify-center gap-2.5 px-4 text-sm sm:w-auto ${
              isBulk ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-800"
            }`}
          >
            <CopyPlus size={18} />
            Bulk Add Mode
          </button>

          <div className="flex w-full gap-2.5 sm:ml-auto sm:w-auto">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex h-10 flex-1 items-center justify-center gap-2.5 bg-gray-200 text-sm text-gray-800 sm:w-[110px] sm:flex-none"
            >
              <X size={18} />
              Cancel
            </button>
            <button
              type="submit"
              className="flex h-10 flex-1 items-center justify-center gap-2.5 bg-emerald-500 text-sm text-white sm:w-[94px] sm:flex-none"
            >
              <Save size={18} />
              Save
            </button>
          </div>
        </div>

        <div className="space-y-4 p-3 sm:space-y-6 sm:p-6">
          {serverError && (
            <p className="break-words border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {serverError}
            </p>
          )}

          {/* Exam / Question Information */}
          <section className="bg-white">
            <h2 className="flex h-10 items-center bg-blue-600 px-2.5 text-base font-semibold text-white">
              {isBulk ? "Exam Info" : "Question Information"}
            </h2>

            <div className="space-y-4 p-3 sm:p-4">
              <div>
                <label htmlFor="exam" className="mb-1.5 block text-base text-gray-800">
                  Exam
                </label>

                <div className="relative">
                  {mode === "exam" ? (
                    <select
                      value={id}
                      disabled
                      className="h-[46px] w-full appearance-none truncate border border-gray-200 bg-white pl-2.5 pr-10 text-sm text-gray-400 outline-none"
                    >
                      <option value={id}>
                        {datauseExam?.payload?.exam?.title || "Loading..."}
                      </option>
                    </select>
                  ) : (
                    <select
                      {...register("examId")}
                      id="exam"
                      className="h-[46px] w-full appearance-none truncate border border-gray-200 bg-white pl-2.5 pr-10 text-sm text-gray-400 outline-none focus:border-blue-600"
                    >
                      <option value="" disabled>
                        Select exam
                      </option>

                      {DatauseAllExams?.payload?.data?.map(function (exam) {
                        return (
                          <option key={exam.id} value={exam.id}>
                            {exam.title}
                          </option>
                        );
                      })}
                    </select>
                  )}

                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                </div>

                {mode === "general" && errors.examId?.message && (
                  <p className="mt-1 text-sm text-red-500">{errors.examId.message}</p>
                )}
              </div>

              {!isBulk && headline}
            </div>
          </section>

          {/* Questions / Answers */}
          <section className="bg-white">
            <h2 className="flex h-10 items-center bg-blue-600 px-2.5 text-base font-semibold text-white">
              {isBulk ? "Questions" : "Question Answers"}
            </h2>

            {/* Tabs */}
            {isBulk && (
              <div className="flex overflow-x-auto">
                {fields.map(function (field, index) {
                  return (
                    <div key={field.id} className="relative flex min-w-[72px] flex-1">
                      <button
                        type="button"
                        onClick={function () {
                          setActive(index);
                        }}
                        className={`h-[34px] flex-1 border-r border-gray-200 text-sm ${
                          active === index ? "bg-blue-50 text-blue-600" : "text-gray-800"
                        }`}
                      >
                        Q{index + 1}
                      </button>

                      {fields.length > 1 && (
                        <button
                          type="button"
                          onClick={function () {
                            remove(index);

                            if (active === index) {
                              setActive(Math.max(0, index - 1));
                            } else if (active > index) {
                              setActive(active - 1);
                            }
                          }}
                          className="px-2 text-red-500 hover:bg-red-50"
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  );
                })}
                <button
                  type="button"
                  onClick={function () {
                    append({
                      text: "",
                      answers: [],
                    });

                    setActive(fields.length);
                  }}
                  className="flex h-[34px] w-[34px] shrink-0 items-center justify-center bg-gray-200"
                >
                  <Plus size={16} />
                </button>
              </div>
            )}

            <div className={isBulk ? "space-y-4 border border-blue-600 p-2 sm:p-3.5" : ""}>
              {isBulk && (
                <div>
                  <label className="mb-1.5 block text-base text-gray-800">
                    Question Headline
                  </label>
                  <input
                    key={fields[active].id}
                    {...register(`questions.${active}.text`)}
                    className="h-[46px] w-full border border-gray-200 px-2.5 text-sm outline-none focus:border-blue-600"
                  />
                </div>
              )}

              <div>
                <div className="flex h-10 items-center bg-gray-200">
                  <span className="flex-1 pl-3 text-sm font-medium text-gray-800 sm:pl-14">
                    Body
                  </span>

                  <button
                    type="button"
                    onClick={function () {
                      setIsAdded(true);
                    }}
                    className="flex h-full items-center justify-center gap-2.5 bg-emerald-500 px-3 text-sm text-white sm:w-[150px] sm:px-0"
                  >
                    <Plus size={18} />
                    Add Answer
                  </button>
                </div>

                {/* Answers List */}
                {Currentanswer.map(function (answer, index) {
                  return (
                    <div key={index} className="flex h-[50px] items-center border-b border-gray-100">
                      <button
                        type="button"
                        onClick={function () {
                          const newAnswers = Currentanswer.filter(function (_, i) {
                            return i !== index;
                          });

                          setValue(answersPath, newAnswers, {
                            shouldDirty: true,
                            shouldValidate: true,
                          });
                        }}
                        aria-label="Delete answer"
                        className="flex h-full w-10 shrink-0 items-center justify-center bg-red-50 text-red-600 sm:w-[50px]"
                      >
                        <Trash2 size={18} />
                      </button>

<input
  key={`${answersPath}.${index}`}
  {...register(`${answersPath}.${index}.text`)}
  
  className="mx-2 h-9 min-w-0 flex-1 border border-gray-200 px-2 text-sm text-gray-800 outline-none focus:border-blue-600"
                      />

                      <button
                        type="button"
                        onClick={function () {
                          const updatedAnswers = Currentanswer.map(function (item, i) {
                            return { ...item, isCorrect: i === index };
                          });

                          setValue(answersPath, updatedAnswers, {
                            shouldDirty: true,
                            shouldValidate: true,
                          });
                        }}
                        aria-label={answer.isCorrect ? "Correct Answer" : "Mark Correct"}
                        className={`mr-2 flex h-[30px] shrink-0 items-center gap-1.5 px-2.5 text-xs sm:mr-3 ${
                          answer.isCorrect ? "text-emerald-600" : "bg-gray-200 text-gray-800"
                        }`}
                      >
                        {answer.isCorrect ? <CheckCheck size={14} /> : <Check size={14} />}
                        <span className="hidden sm:inline">
                          {answer.isCorrect ? "Correct Answer" : "Mark Correct"}
                        </span>
                      </button>
                    </div>
                  );
                })}

                <p className="px-4 py-2 text-sm text-red-500">
                  {isBulk
                    ? errors.questions?.[active]?.answers?.root?.message ??
                      errors.questions?.[active]?.answers?.message
                    : errors.answers?.root?.message ?? errors.answers?.message}
                </p>

                {/* New Answer Form */}
                {isAdded && (
                  <div className="flex h-[60px] items-center bg-emerald-50 px-2 sm:px-2.5">
                    <button
                      type="button"
                      onClick={function () {
                        setIsAdded(false);
                        setvalueanswer("");
                      }}
                      aria-label="Cancel new answer"
                      className="flex size-[30px] shrink-0 items-center justify-center rounded-full border border-emerald-200 text-gray-800"
                    >
                      <X size={16} />
                    </button>

                    <input
                      value={valueanswer}
                      onChange={function (e) {
                        setvalueanswer(e.target.value);
                      }}
                      type="text"
                      placeholder="Enter answer body"
                      className="mx-2 h-10 min-w-0 flex-1 border border-emerald-500 bg-white px-2.5 text-sm outline-none placeholder:text-gray-400 sm:ml-5 sm:mr-2.5"
                    />

                    <button
                      type="button"
                      disabled={!valueanswer.trim()}
                      onClick={function () {
                        addanswer();
                        setIsAdded(false);
                      }}
                      className="flex h-10 shrink-0 items-center justify-center gap-2 bg-emerald-500 px-3 text-sm font-medium text-white hover:bg-emerald-600 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500 sm:w-[130px] sm:px-0"
                    >
                      <Plus size={18} />
                      Add
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </form>
    </main>
  </div>
);
}  ;