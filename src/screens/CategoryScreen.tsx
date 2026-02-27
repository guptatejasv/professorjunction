import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { pdfs } from '../data/mockData';
import PDFCard from '../components/PDFCard';
import { useAuth } from '../context/AuthContext';
import { useBookmark } from '../context/BookmarkContext';
import { Category } from '../types';

interface CategoryScreenProps {
  navigation: any;
  route: any;
}

const CategoryScreen: React.FC<CategoryScreenProps> = ({
  navigation,
  route,
}) => {
  const { category } = route.params as { category: Category };
  const { user } = useAuth();
  const { bookmarks, addBookmark, removeBookmark, isBookmarked } =
    useBookmark();
  const [categoryPdfs, setCategoryPdfs] = useState(pdfs);

  useEffect(() => {
    const filtered = pdfs.filter(pdf => pdf.category === category.name);
    setCategoryPdfs(filtered);
  }, [category]);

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

  const renderHeader = () => (
    <LinearGradient
      colors={[category.color, `${category.color}99`]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.headerGradient}
    >
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        <Icon name="chevron-left" size={28} color="#FFFFFF" />
      </TouchableOpacity>

      <View style={styles.headerContent}>
        <Icon name={category.icon} size={50} color="#FFFFFF" />
        <Text style={styles.headerTitle}>{category.name}</Text>
        <Text style={styles.headerSubtitle}>
          {categoryPdfs.length} PDFs available
        </Text>
      </View>
    </LinearGradient>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={categoryPdfs}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <PDFCard
            pdf={item}
            onPress={() => navigation.navigate('PDFViewer', { pdf: item })}
            isBookmarked={isBookmarked(item.id, user?.id || '')}
            onBookmarkPress={() => handleBookmark(item.id)}
          />
        )}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name="file-document-outline" size={64} color="#DDD" />
            <Text style={styles.emptyText}>No PDFs found in this category</Text>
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
  backButton: {
    position: 'absolute',
    top: 16,
    left: 24,
    zIndex: 10,
  },
  headerContent: {
    alignItems: 'center',
    marginTop: 20,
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
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#999999',
    marginTop: 16,
  },
});

export default CategoryScreen;
