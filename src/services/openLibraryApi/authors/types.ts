export interface FetchAuthorVariables {
  authorId: string;
}

export interface Author {
  bio?:
    | string
    | {
        value: string;
      };
  birth_date?: string;
  death_date?: string;
  key: string;
  name: string;
  photos?: number[];
  type: {
    key: '/type/author';
  };
}

export interface AuthorRedirect {
  location: string;
  type: {
    key: '/type/redirect';
  };
}

export interface DeletedAuthor {
  type: {
    key: '/type/delete';
  };
}

export type FetchAuthorResponse = Author | AuthorRedirect | DeletedAuthor;
