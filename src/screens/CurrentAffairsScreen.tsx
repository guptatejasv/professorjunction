/**
 * Current Affairs Screen - News & Articles
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Image,
  FlatList,
  RefreshControl,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import apiClient from '../services/api';

interface Article {
  _id: string;
  title: string;
  description: string;
  category: string;
  imageUrl?: string;
  views: number;
  comments: number;
  isBookmarked?: boolean;
  publishedAt: string;
  author?: string;
}

interface CurrentAffairsScreenProps {
  navigation: any;
}

const CurrentAffairsScreen: React.FC<CurrentAffairsScreenProps> = ({
  navigation,
}) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [featured, setFeatured] = useState<Article[]>([]);
  const [trending, setTrending] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeTab, setActiveTab] = useState<
    'latest' | 'featured' | 'trending'
  >('latest');

  const categories = ['All', 'Technology', 'Education', 'Science', 'Politics'];

  useEffect(() => {
    loadArticles();
  }, [selectedCategory]);

  const loadArticles = async () => {
    try {
      setLoading(true);
      const [articlesRes, featuredRes, trendingRes] = await Promise.all([
        apiClient.getArticles(
          1,
          20,
          selectedCategory === 'All' ? undefined : selectedCategory,
        ),
        apiClient.getFeaturedArticles(),
        apiClient.getTrendingArticles(),
      ]);

      if (articlesRes.success) {
        setArticles(articlesRes.data.articles || []);
      }
      if (featuredRes.success) {
        setFeatured(featuredRes.data.articles || []);
      }
      if (trendingRes.success) {
        setTrending(trendingRes.data.articles || []);
      }
    } catch (error) {
      console.error('Failed to load articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadArticles();
    setRefreshing(false);
  };

  const toggleBookmark = async (articleId: string, isBookmarked: boolean) => {
    try {
      if (isBookmarked) {
        await apiClient.removeBookmark(articleId);
      } else {
        await apiClient.bookmarkArticle(articleId);
      }

      // Update local state
      const updateArticles = (articles: Article[]) =>
        articles.map(article =>
          article._id === articleId
            ? { ...article, isBookmarked: !isBookmarked }
            : article,
        );

      setArticles(updateArticles(articles));
      setFeatured(updateArticles(featured));
      setTrending(updateArticles(trending));
    } catch (error) {
      console.error('Failed to bookmark article:', error);
    }
  };

  const renderArticleCard = (article: Article) => (
    <TouchableOpacity
      key={article._id}
      style={styles.articleCard}
      onPress={() => navigation.navigate('ArticleDetail', { article })}
    >
      <View style={styles.articleImageContainer}>
        {article.imageUrl ? (
          <Image
            source={{ uri: article.imageUrl }}
            style={styles.articleImage}
          />
        ) : (
          <View style={styles.articleImagePlaceholder}>
            <Icon name="newspaper" size={40} color="#667EEA" />
          </View>
        )}
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryBadgeText}>{article.category}</Text>
        </View>
      </View>

      <View style={styles.articleContent}>
        <Text style={styles.articleTitle} numberOfLines={2}>
          {article.title}
        </Text>
        <Text style={styles.articleDescription} numberOfLines={2}>
          {article.description}
        </Text>

        <View style={styles.articleFooter}>
          <View style={styles.articleMeta}>
            <View style={styles.metaItem}>
              <Icon name="eye" size={14} color="#718096" />
              <Text style={styles.metaText}>{article.views || 0}</Text>
            </View>
            <View style={styles.metaItem}>
              <Icon name="comment" size={14} color="#718096" />
              <Text style={styles.metaText}>{article.comments || 0}</Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() =>
              toggleBookmark(article._id, article.isBookmarked || false)
            }
          >
            <Icon
              name={article.isBookmarked ? 'bookmark' : 'bookmark-outline'}
              size={18}
              color={article.isBookmarked ? '#FFD93D' : '#718096'}
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderFeaturedCard = (article: Article) => (
    <TouchableOpacity
      key={article._id}
      style={styles.featuredCard}
      onPress={() => navigation.navigate('ArticleDetail', { article })}
    >
      <View style={styles.featuredImageContainer}>
        {article.imageUrl ? (
          <Image
            source={{ uri: article.imageUrl }}
            style={styles.featuredImage}
          />
        ) : (
          <View style={styles.featuredImagePlaceholder}>
            <Icon name="newspaper" size={50} color="#FFFFFF" />
          </View>
        )}
        <LinearGradient
          colors={['transparent', 'rgba(0, 0, 0, 0.6)']}
          style={styles.featuredGradient}
        >
          <View style={styles.featuredContent}>
            <Text style={styles.featuredTitle}>{article.title}</Text>
            <View style={styles.featuredMeta}>
              <Text style={styles.featuredMetaText}>
                {new Date(article.publishedAt).toLocaleDateString()}
              </Text>
            </View>
          </View>
        </LinearGradient>
      </View>
    </TouchableOpacity>
  );

  const renderHeader = () => (
    <View>
      {/* Header */}
      <LinearGradient
        colors={['#667EEA', '#764BA2']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="chevron-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.headerTitle}>
            <Icon name="newspaper" size={20} color="#FFFFFF" />
            <Text style={styles.headerText}>Current Affairs</Text>
          </View>
          <TouchableOpacity onPress={onRefresh}>
            <Icon name="refresh" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {(['latest', 'featured', 'trending'] as const).map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.tabTextActive,
              ]}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
            {activeTab === tab && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* Categories */}
      {activeTab === 'latest' && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
        >
          {categories.map(category => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  selectedCategory === category &&
                    styles.categoryChipTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* Featured Section */}
      {activeTab === 'featured' && featured.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.featuredContainer}
          scrollEventThrottle={16}
        >
          {featured.map(renderFeaturedCard)}
        </ScrollView>
      )}
    </View>
  );

  const displayArticles =
    activeTab === 'latest'
      ? articles
      : activeTab === 'featured'
      ? featured
      : trending;

  return (
    <SafeAreaView style={styles.container}>
      {loading && articles.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#667EEA" />
        </View>
      ) : (
        <FlatList
          data={displayArticles}
          renderItem={({ item }) => renderArticleCard(item)}
          keyExtractor={item => item._id}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Icon name="newspaper" size={60} color="#D0D0D0" />
              <Text style={styles.emptyText}>No articles found</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#667EEA',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#718096',
  },
  tabTextActive: {
    color: '#667EEA',
    fontWeight: '600',
  },
  tabIndicator: {
    width: 30,
    height: 2,
    backgroundColor: '#667EEA',
    marginTop: 8,
  },
  categoriesContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#F0F0F0',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  categoryChipActive: {
    backgroundColor: '#667EEA',
    borderColor: '#667EEA',
  },
  categoryChipText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#718096',
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },
  featuredContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  featuredCard: {
    width: 280,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    marginRight: 8,
  },
  featuredImageContainer: {
    width: '100%',
    height: 160,
    position: 'relative',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredImagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#667EEA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featuredGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    justifyContent: 'flex-end',
    padding: 12,
  },
  featuredContent: {
    gap: 6,
  },
  featuredTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  featuredMeta: {
    flexDirection: 'row',
    gap: 8,
  },
  featuredMetaText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  articleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  articleImageContainer: {
    width: 100,
    height: 100,
    position: 'relative',
  },
  articleImage: {
    width: '100%',
    height: '100%',
  },
  articleImagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: '#667EEA',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  articleContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  articleTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2D3748',
    lineHeight: 18,
  },
  articleDescription: {
    fontSize: 11,
    color: '#718096',
    lineHeight: 16,
    marginTop: 4,
  },
  articleFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  articleMeta: {
    flexDirection: 'row',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    color: '#718096',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyText: {
    fontSize: 16,
    color: '#718096',
    marginTop: 12,
  },
});

export default CurrentAffairsScreen;
