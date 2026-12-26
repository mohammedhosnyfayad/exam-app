export interface ExamsResponse {
  status: boolean;
  code: number;
  payload: {
    data: {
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
      };
      questionsCount: number;
    }[];
    metadata: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}