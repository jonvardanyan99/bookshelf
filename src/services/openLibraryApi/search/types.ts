export type SearchSort = 'new' | 'random.daily' | 'trending' | 'want_to_read';

export interface SearchWorksVariables {
  limit?: number;
  query: string;
  sort?: SearchSort;
}

export interface SearchWorksResponse {
  docs: {
    author_name?: string[];
    cover_i?: number;
    key: string;
    title: string;
  }[];
}

export interface SearchWorksByTextVariables {
  limit: number;
  page: number;
  query: string;
}

export interface WorkSearchResults {
  docs: {
    author_name?: string[];
    cover_i?: number;
    first_publish_year?: number;
    key: string;
    title: string;
  }[];
  numFound: number;
}

export type SearchWorksByTextResponse = WorkSearchResults;

export interface SearchWorkByIdVariables {
  workId: string;
}

export interface SearchWorkByIdResponse {
  docs: {
    cover_i?: number;
    first_publish_year?: number;
  }[];
}

export interface SearchWorksByAuthorVariables {
  authorId: string;
  limit: number;
  page: number;
}

export type SearchWorksByAuthorResponse = WorkSearchResults;

export interface SearchWorksBySubjectVariables {
  limit: number;
  page: number;
  query: string;
}

export type SearchWorksBySubjectResponse = WorkSearchResults;

export interface SearchAuthorsVariables {
  limit: number;
  page: number;
  query: string;
}

export interface SearchAuthorsResponse {
  docs: {
    birth_date?: string;
    death_date?: string;
    key: string;
    name: string;
    top_work?: string;
    work_count: number;
  }[];
  numFound: number;
}
