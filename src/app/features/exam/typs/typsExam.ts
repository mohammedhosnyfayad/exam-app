export type Answer = {
  id: string;
  text: string;
};

export type Question = {
  id: string;
  text: string;
  examId: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
  answers: Answer[];
};

export type ExamQuestionsResponse = {
  status: boolean;
  code: number;
  payload: {
    questions: Question[];
  };
};



export type AnswersForm = {
  [questionId: string]: string;
};
