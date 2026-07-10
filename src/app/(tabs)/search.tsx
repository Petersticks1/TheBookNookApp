import React, { useState, useEffect } from 'react';
import { View, FlatList, TextInput, StyleSheet } from 'react-native';
import { useLazySearchBooksQuery } from '@/redux/api/booksApi';
import { BookCard } from '@/components/books/BookCard';
import { LoadingView, ErrorView, EmptyView } from '@/components/common';
import { colors, spacing, radius, typography } from '@/constants/theme';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const limit = 20;

  const [triggerSearch, { data, isLoading, isError, isFetching }] = useLazySearchBooksQuery();

  // Debounce search
  useEffect(() => {
    if (!query.trim()) return;

    const timeoutId = setTimeout(() => {
      setPage(1);
      triggerSearch({ query, page: 1, limit });
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [query, triggerSearch]);

  const handleLoadMore = () => {
    if (!isFetching && data && data.docs.length >= limit) {
      const nextPage = page + 1;
      setPage(nextPage);
      triggerSearch({ query, page: nextPage, limit });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for books, authors..."
          value={query}
          onChangeText={setQuery}
          clearButtonMode="while-editing"
          returnKeyType="search"
        />
      </View>

      {isLoading && page === 1 ? (
        <LoadingView />
      ) : isError ? (
        <ErrorView onRetry={() => triggerSearch({ query, page, limit })} />
      ) : (
        <FlatList
          data={data?.docs || []}
          keyExtractor={(item, index) => `${item.id}-${index}`}
          renderItem={({ item }) => <BookCard book={item} />}
          contentContainerStyle={styles.listContainer}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={
            query.trim() ? <EmptyView message="No books found." /> : <EmptyView message="Start typing to search for books." />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchContainer: {
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchInput: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    fontSize: typography.sizes.md,
    color: colors.text.primary,
  },
  listContainer: {
    paddingVertical: spacing.md,
    flexGrow: 1,
  },
});
