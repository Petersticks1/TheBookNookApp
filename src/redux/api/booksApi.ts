import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Book } from '../../types';

// Deterministic seed function to generate consistent mock numbers based on ID
const generateMockData = (id: string) => {
  const seed = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return {
    price: parseFloat(((seed % 20) + 9.99).toFixed(2)),
    rating: parseFloat(((seed % 10) / 2 + 1).toFixed(1)),
    reviewCount: (seed * 7) % 500,
    stock: (seed * 3) % 20,
  };
};

export const booksApi = createApi({
  reducerPath: 'booksApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://openlibrary.org/' }),
  endpoints: (builder) => ({
    searchBooks: builder.query<{ docs: Book[]; numFound: number }, { query: string; page: number; limit: number }>({
      query: ({ query, page, limit }) => `search.json?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`,
      transformResponse: (response: any) => {
        const docs = response.docs.map((item: any) => {
          const id = item.key ? item.key.replace('/works/', '') : Math.random().toString();
          const mockData = generateMockData(id);
          return {
            id,
            title: item.title || 'Unknown Title',
            author: item.author_name ? item.author_name.join(', ') : 'Unknown Author',
            description: item.first_sentence ? (typeof item.first_sentence === 'string' ? item.first_sentence : item.first_sentence.value) : 'No description available.',
            image: item.cover_i ? `https://covers.openlibrary.org/b/id/${item.cover_i}-L.jpg` : '',
            category: item.subject ? item.subject[0] : 'Uncategorized',
            rating: mockData.rating,
            reviewCount: mockData.reviewCount,
            price: mockData.price,
            stock: mockData.stock,
            isFavorite: false,
          };
        });
        return { docs, numFound: response.numFound };
      },
      // Keep same cache entry for the same query string, so pages merge
      serializeQueryArgs: ({ endpointName, queryArgs }) => {
        return `${endpointName}-${queryArgs.query}`;
      },
      // Always merge incoming docs to the existing cache
      merge: (currentCache, newItems) => {
        currentCache.docs.push(...newItems.docs);
        currentCache.numFound = newItems.numFound;
      },
      // Refetch when the page arg changes
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.page !== previousArg?.page;
      },
    }),
    getBookDetails: builder.query<Book, string>({
      query: (id) => `works/${id}.json`,
      transformResponse: (response: any, meta, id) => {
        const mockData = generateMockData(id);
        const description = response.description 
          ? (typeof response.description === 'string' ? response.description : response.description.value)
          : 'No description available.';
        
        return {
          id,
          title: response.title || 'Unknown Title',
          author: 'Unknown Author', // authors endpoint requires separate fetch, mocked for simplicity
          description,
          image: response.covers && response.covers.length > 0 ? `https://covers.openlibrary.org/b/id/${response.covers[0]}-L.jpg` : '',
          category: response.subjects ? response.subjects[0] : 'Uncategorized',
          rating: mockData.rating,
          reviewCount: mockData.reviewCount,
          price: mockData.price,
          stock: mockData.stock,
          isFavorite: false,
        };
      },
    }),
  }),
});

export const { useSearchBooksQuery, useGetBookDetailsQuery, useLazySearchBooksQuery } = booksApi;
