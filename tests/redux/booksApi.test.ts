import { configureStore } from '@reduxjs/toolkit';
import { booksApi } from '../../src/redux/api/booksApi';

// Create a test store
const createTestStore = () =>
  configureStore({
    reducer: {
      [booksApi.reducerPath]: booksApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(booksApi.middleware),
  });

describe('booksApi', () => {
  let store: ReturnType<typeof createTestStore>;

  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  beforeEach(() => {
    store = createTestStore();
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.resetAllMocks();
    store.dispatch(booksApi.util.resetApiState());
  });

  it('handles searchBooks successfully', async () => {
    const mockResponse = {
      numFound: 1,
      docs: [
        {
          key: '/works/OL12345W',
          title: 'Test Book',
          author_name: ['Test Author'],
          first_sentence: { value: 'This is a test.' },
          cover_i: 12345,
          subject: ['Fiction'],
        },
      ],
    };

    const fetchResponse = {
      ok: true,
      status: 200,
      json: async () => mockResponse,
      text: async () => JSON.stringify(mockResponse),
      clone: function() { return this; },
      headers: { get: () => 'application/json', forEach: () => {} },
    };
    (global.fetch as jest.Mock).mockResolvedValueOnce(fetchResponse);

    const action = await store.dispatch(
      booksApi.endpoints.searchBooks.initiate({ query: 'test', page: 1, limit: 10 })
    );

    if (action.status === 'rejected') {
      console.log('Action rejected:', JSON.stringify(action, null, 2));
    }

    expect(action.status).toBe('fulfilled');
    expect(action.data?.numFound).toBe(1);
    
    const book = action.data?.docs[0];
    expect(book?.id).toBe('OL12345W');
    expect(book?.title).toBe('Test Book');
    expect(book?.author).toBe('Test Author');
    expect(book?.description).toBe('This is a test.');
    // Check if deterministic mock data was generated
    expect(typeof book?.price).toBe('number');
  });

  it('handles searchBooks error state', async () => {
    const errorResponse = {
      ok: false,
      status: 500,
      json: async () => ({ error: 'Internal Server Error' }),
      text: async () => JSON.stringify({ error: 'Internal Server Error' }),
      clone: function() { return this; },
      headers: { get: () => 'application/json', forEach: () => {} },
    };
    (global.fetch as jest.Mock).mockResolvedValueOnce(errorResponse);

    const action = await store.dispatch(
      booksApi.endpoints.searchBooks.initiate({ query: 'error', page: 1, limit: 10 })
    );

    expect(action.status).toBe('rejected');
    expect(action.isError).toBe(true);
  });
});
