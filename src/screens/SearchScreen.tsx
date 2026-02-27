import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ModernTextInput from '../components/ModernTextInput';
import PDFCard from '../components/PDFCard';
import { pdfs } from '../data/mockData';
import { searchPDFs } from '../utils/pdfUtils';
import { useAuth } from '../context/AuthContext';
import { useBookmark } from '../context/BookmarkContext';

interface SearchScreenProps {
  navigation: any;
}

const SearchScreen: React.FC<SearchScreenProps> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(pdfs);
  const { user } = useAuth();
  const { isBookmarked, addBookmark, removeBookmark } = useBookmark();

  useEffect(() => {
    const results = searchPDFs(pdfs, searchQuery);
    setSearchResults(results);
  }, [searchQuery]);

  const handleBookmark = async (pdfId: string) => {
    try {
      if (isBookmarked(pdfId, user?.id || '')) {
        await removeBookmark(pdfId, user?.id || '');
      } else {
        await addBookmark(pdfId, user?.id || '');
      }
    } catch (error) {
      console.error('Bookmark error:', error);
    }
  };

  const handleClear = () => {
    setSearchQuery('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Icon name="chevron-left" size={28} color="#2C2C2C" />
        </TouchableOpacity>

        <View style={styles.searchInputContainer}>
          <ModernTextInput
            placeholder="Search PDFs by title, author, category..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            icon="magnify"
            onClear={handleClear}
            style={{ marginBottom: 0 }}
          />
        </View>
      </View>

      <FlatList
        data={searchResults}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <PDFCard
            pdf={item}
            onPress={() => navigation.navigate('PDFViewer', { pdf: item })}
            isBookmarked={isBookmarked(item.id, user?.id || '')}
            onBookmarkPress={() => handleBookmark(item.id)}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name="magnify" size={64} color="#DDD" />
            <Text style={styles.emptyText}>No PDFs found</Text>
            <Text style={styles.emptySubtext}>
              Try searching with different keywords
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  backButton: {
    marginRight: 12,
    padding: 4,
  },
  searchInputContainer: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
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

export default SearchScreen;
