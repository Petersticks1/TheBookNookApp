import React, { useState, useEffect } from 'react';
import { View, FlatList, TextInput, StyleSheet, ActivityIndicator } from 'react-native';
import { useLazySearchBooksQuery } from '@/redux/api/booksApi';
import { BookCard } from '@/components/books/BookCard';
import { LoadingView, ErrorView, EmptyView } from '@/components/common';
import { spacing, radius, typography } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { ThemeColors } from '@/constants/theme/colors';

/**
 * Search Screen
 * Allows users to search for books by title or author.
 * Implements a debounce on the text input to prevent excessive API calls.
 */
export default function SearchScreen() {
  const { colors } = useTheme();
  const styles = React.useMemo(() => getStyles(colors), [colors]);

  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const limit = 20;

  // useLazy variant so we only trigger queries when the user types
  const [triggerSearch, { data, isLoading, isError, isFetching }] = useLazySearchBooksQuery();

  const [isDebouncing, setIsDebouncing] = useState(false);

  /**
   * Debounce search effect.
   * Waits 500ms after the user stops typing before triggering the API call.
   */
  useEffect(() => {
    if (!query.trim()) {
      setIsDebouncing(false);
      return;
    }

    setIsDebouncing(true);
    const timeoutId = setTimeout(() => {
      setPage(1);
      setIsDebouncing(false);
      triggerSearch({ query, page: 1, limit });
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [query, triggerSearch]);

  /**
   * Pagination handler for infinite scrolling.
   */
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
          placeholderTextColor={colors.text.secondary}
          value={query}
          onChangeText={setQuery}
          clearButtonMode="while-editing"
          returnKeyType="search"
        />
      </View>

      {/* Conditional rendering based on search state */}
      {!query.trim() ? (
        <EmptyView message="Start typing to search for books." icon="mdi:book-search-outline" />
      ) : isDebouncing || (isLoading && page === 1) ? (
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
          ListEmptyComponent={<EmptyView message="No books found." icon="mdi:book-remove-outline" />}
          ListFooterComponent={() => 
            isFetching && page > 1 ? (
              <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color={colors.primary} />
              </View>
            ) : null
          }
        />
      )}
    </View>
  );
}

const getStyles = (colors: ThemeColors) => StyleSheet.create({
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
  footerLoader: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
});
