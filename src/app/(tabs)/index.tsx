import React, { useState } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useSearchBooksQuery } from '@/redux/api/booksApi';
import { BookCard } from '@/components/books/BookCard';
import { LoadingView, ErrorView, EmptyView } from '@/components/common';
import { useTheme } from '@/context/ThemeContext';
import { ThemeColors } from '@/constants/theme/colors';

/**
 * Home Screen
 * Displays a paginated list of books (defaulted to 'fiction').
 * Implements infinite scrolling by leveraging RTK Query's cache merging.
 */
export default function HomeScreen() {
  const { colors } = useTheme();
  const styles = React.useMemo(() => getStyles(colors), [colors]);

  const [page, setPage] = useState(1);
  const limit = 20;

  // Fetch the default query data, maintaining page and limit state
  const { data, isLoading, isError, error, refetch, isFetching } = useSearchBooksQuery({
    query: 'fiction',
    page,
    limit,
  });

  // Display full-screen loader only on the initial mount/fetch
  if (isLoading && page === 1) {
    return <LoadingView />;
  }

  // Display error state if the first load fails
  if (isError && page === 1) {
    return <ErrorView onRetry={refetch} />;
  }

  /**
   * Callback fired when the user scrolls near the end of the FlatList.
   * Increments the page number if there are more items to fetch.
   */
  const handleLoadMore = () => {
    // Basic pagination logic: check if we are not actively fetching 
    // and if the previous request yielded a full limit of items.
    if (!isFetching && data && data.docs.length >= limit) {
      setPage(prev => prev + 1);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data?.docs || []}
        // Use composite keys since OpenLibrary can sometimes return duplicate IDs
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => <BookCard book={item} />}
        contentContainerStyle={styles.listContainer}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={<EmptyView message="No books found." icon="mdi:book-remove-outline" />}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        // Renders a small loading indicator at the bottom while paginating
        ListFooterComponent={() => 
          isFetching && page > 1 ? (
            <View style={styles.footerLoader}>
              <ActivityIndicator size="small" color={colors.primary} />
            </View>
          ) : null
        }
      />
    </View>
  );
}

const getStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContainer: {
    paddingVertical: 16,
  },
  footerLoader: {
    paddingVertical: 16,
    alignItems: 'center',
  },
});
