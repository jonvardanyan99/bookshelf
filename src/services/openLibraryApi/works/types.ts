export interface FetchWorkVariables {
  workId: string;
}

export interface Work {
  authors?: {
    author: {
      key: string;
    };
  }[];
  covers?: number[];
  description?:
    | string
    | {
        value: string;
      };
  first_publish_date?: string;
  subjects?: string[];
  title: string;
  type: {
    key: '/type/work';
  };
}

export interface WorkRedirect {
  location: string;
  type: {
    key: '/type/redirect';
  };
}

export interface DeletedWork {
  type: {
    key: '/type/delete';
  };
}

export type FetchWorkResponse = DeletedWork | Work | WorkRedirect;

export interface FetchWorkRatingsResponse {
  summary: {
    average: number | null;
    count: number;
  };
}

export interface FetchWorkBookshelvesResponse {
  counts: {
    already_read: number;
    currently_reading: number;
    want_to_read: number;
  };
}
