import { fetchOpenLibraryApi } from '@/services/openLibraryApi';
import type {
  FetchSubjectResponse,
  FetchSubjectVariables,
} from '@/services/openLibraryApi/subjects/types';

export const fetchSubject = ({ limit = 3, subject }: FetchSubjectVariables) =>
  fetchOpenLibraryApi<FetchSubjectResponse>(`/subjects/${subject}.json`, { limit: String(limit) });
