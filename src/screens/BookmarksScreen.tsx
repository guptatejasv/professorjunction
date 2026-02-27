import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import PDFCard from '../components/PDFCard';
import { pdfs } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useBookmark } from '../context/BookmarkContext';

interface BookmarksScreenProps {
  navigation: any;
}

const BookmarksScreen: React.FC<BookmarksScreenProps> = ({ navigation }) => {
  const { user } = useAuth();
  const { bookmarks, removeBookmark, isBookmarked, loadBookmarks } =
    useBookmark();
  const [bookmarkedPdfs, setBookmarkedPdfs] = useState(pdfs);

  useEffect(() => {
    loadBookmarks(user?.id || '');
  }, [user?.id]);

  useEffect(() => {
    const bookmarkedIds = bookmarks.map(b => b.pdfId);
    const filtered = pdfs.filter(pdf => bookmarkedIds.includes(pdf.id));
    setBookmarkedPdfs(filtered);
  }, [bookmarks]);

  const handleRemoveBookmark = async (pdfId: string) => {
    try {
      await removeBookmark(pdfId, user?.id || '');
    } catch (error) {
      console.error('Error removing bookmark:', error);
    }
  };

  const renderHeader = () => (
    <LinearGradient
      colors={['#FFD93D', '#FB6B3D']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.headerGradient}
    >
      <View style={styles.headerContent}>
        <Icon name="bookmark" size={50} color="#FFFFFF" />
        <Text style={styles.headerTitle}>My Bookmarks</Text>
        <Text style={styles.headerSubtitle}>
          {bookmarkedPdfs.length} saved PDFs
        </Text>
      </View>
    </LinearGradient>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={bookmarkedPdfs}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <PDFCard
            pdf={item}
            onPress={() => navigation.navigate('PDFViewer', { pdf: item })}
            isBookmarked={isBookmarked(item.id, user?.id || '')}
            onBookmarkPress={() => handleRemoveBookmark(item.id)}
          />
        )}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name="bookmark-outline" size={64} color="#DDD" />
            <Text style={styles.emptyText}>No bookmarks yet</Text>
            <Text style={styles.emptySubtext}>
              Bookmark PDFs to save them for later reading
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  headerGradient: {
    paddingVertical: 40,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    marginBottom: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 16,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C2C2C',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999999',
    marginTop: 8,
  },
});

export default BookmarksScreen;
