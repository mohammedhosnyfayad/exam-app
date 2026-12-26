export type ExamDetailsResponse = {
  status: boolean;
  code: number;
  payload: {
    exam: {
      id: string;
      title: string;
      description: string;
      image: string;
      duration: number;
      diplomaId: string;
      immutable: boolean;
      createdAt: string;
      updatedAt: string;
      diploma: {
        id: string;
        title: string;
        description: string;
        image: string;
      };
      questionsCount: number;
    };
  };
};
export type DataExamEditType = {
  title: string;
  description: string;
  image: string;
  duration: number;
  diplomaId: string;
};