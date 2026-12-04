export interface FetchSubjectVariables {
  limit?: number;
  subject: string;
}

export interface FetchSubjectResponse {
  works: {
    authors: {
      name: string;
    }[];
    cover_id: number | null;
    key: string;
    title: string;
  }[];
}
