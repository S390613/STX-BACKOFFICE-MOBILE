import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { GlobalSearchRequest, GlobalSearchResponse } from 'types/feed';

export const solrService = createApi({
  reducerPath: 'solr',
  baseQuery: fetchBaseQuery({
    baseUrl:
      process.env.NEXT_PUBLIC_USE_PROXY_SERVICE === '1'
        ? '/api/search'
        : process.env.NEXT_PUBLIC_SOLR_SERVICE_URL,
  }),
  endpoints(build) {
    return {
      globalSearch: build.query<GlobalSearchResponse, GlobalSearchRequest>({
        query: (params) => ({ url: '/solr/GlobalSearch/select', params }),
      }),
    };
  },
});
