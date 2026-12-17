import type { SearchSort } from '@/services/openLibraryApi/search/types';

export type ToastType = 'error' | 'success';

export type CoverSize = 'L' | 'M' | 'S';

export type ComponentSize = 'large' | 'medium' | 'small';

export interface Subgenre {
  name: string;
  query: string;
  slug: string;
  sort?: SearchSort;
}

export interface Genre {
  coversSubject: string;
  name: string;
  query: string;
  slug: string;
  subgenres: Subgenre[];
  title: string;
}

export interface SearchType {
  hint: string;
  name: string;
  placeholder: string;
  slug: string;
}

export interface ApiResult<ApiResponse> {
  data: ApiResponse | null;
  status: number | null;
}

export interface ParsedForm<Data> {
  data: Data | null;
  errors: Partial<Record<keyof Data, string[]>>;
  values: Partial<Record<string, string>>;
}
