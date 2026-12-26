import { z } from "zod";

export const QuestionSchema = z.object({
  text: z.string().min(1, "Question is required"),

  examId: z.string().min(1, "Please select an exam"),

  answers: z
    .array(
      z.object({
        text: z.string().min(1, "Answer is required"),
        isCorrect: z.boolean(),
      })
    )
    .min(2, "You must add at least 2 answers")
    .refine(
      function (answers) {
        return answers.some(function (answer) {
          return answer.isCorrect === true;
        });
      },
      {
        message: "You must select at least one correct answer",
      }
    ),
});


export const BulkQuestionSchema = z.object({
  examId: z.string().min(1, "Please select an exam"),

  questions: z
    .array(
      z.object({
        text: z.string().min(1, "Question is required"),

        answers: z
          .array(
            z.object({
              text: z.string().min(1, "Answer is required"),
              isCorrect: z.boolean(),
            })
          )
          .min(2, "You must add at least 2 answers")
          .refine(
            function (answers) {
              return answers.some(function (answer) {
                return answer.isCorrect === true;
              });
            },
            {
              message: "You must select at least one correct answer",
            }
          ),
      })
    )
    .min(1, "You must add at least one question"),
});

