import React, { useState } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useSearchBooksQuery } from '@/redux/api/booksApi';
import { BookCard } from '@/components/books/BookCard';
import { LoadingView, ErrorView, EmptyView } from '@/components/common';
import { useTheme } from '@/context/ThemeContext';
import { ThemeColors } from '@/constants/theme/colors';

export default function HomeScreen() {
  const { colors } = useTheme();
  const styles = React.useMemo(() => getStyles(colors), [colors]);

  const [page, setPage] = useState(1);
  const limit = 20;

  // For home screen, we'll fetch a default query like 'bestsellers' or 'fiction'
  const { data, isLoading, isError, error, refetch, isFetching } = useSearchBooksQuery({
    query: 'fiction',
    page,
    limit,
  });

  if (isLoading && page === 1) {
    return <LoadingView />;
  }

  if (isError && page === 1) {
    return <ErrorView onRetry={refetch} />;
  }

  const handleLoadMore = () => {
    // Basic pagination logic, we check if we actually have more items before bumping the page
    if (!isFetching && data && data.docs.length >= limit) {
      setPage(prev => prev + 1);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data?.docs || []}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => <BookCard book={item} />}
        contentContainerStyle={styles.listContainer}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={<EmptyView message="No books found." icon="mdi:book-remove-outline" />}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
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
