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

export interface SearchWorksByTextResponse {
  docs: {
    author_name?: string[];
    cover_i?: number;
    first_publish_year?: number;
    key: string;
    title: string;
  }[];
  numFound: number;
}

export interface SearchWorkByIdVariables {
  workId: string;
}

export interface SearchWorkByIdResponse {
  docs: {
    cover_i?: number;
  }[];
}
