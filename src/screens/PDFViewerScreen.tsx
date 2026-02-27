import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { PDFDocument } from '../types';
import {
  sharePDFOnWhatsApp,
  downloadPDF,
  formatFileSize,
  formatDate,
} from '../utils/pdfUtils';
import { useAuth } from '../context/AuthContext';
import { useBookmark } from '../context/BookmarkContext';

interface PDFViewerProps {
  navigation: any;
  route: any;
}

const PDFViewerScreen: React.FC<PDFViewerProps> = ({ navigation, route }) => {
  const { pdf } = route.params as { pdf: PDFDocument };
  const { user } = useAuth();
  const { isBookmarked, addBookmark, removeBookmark } = useBookmark();
  const [showDetails, setShowDetails] = useState(false);

  const handleShare = async () => {
    try {
      await sharePDFOnWhatsApp(pdf.url, pdf.title);
    } catch (error) {
      Alert.alert('Error', 'Failed to share PDF');
    }
  };

  const handleDownload = async () => {
    try {
      await downloadPDF(pdf.url, pdf.title);
    } catch (error) {
      Alert.alert('Error', 'Failed to download PDF');
    }
  };

  const handleBookmark = async () => {
    try {
      if (isBookmarked(pdf.id, user?.id || '')) {
        await removeBookmark(pdf.id, user?.id || '');
      } else {
        await addBookmark(pdf.id, user?.id || '');
      }
    } catch (error) {
      console.error('Bookmark error:', error);
    }
  };

  const isCurrentlyBookmarked = isBookmarked(pdf.id, user?.id || '');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <LinearGradient
          colors={['#6C5CE7', '#A29BFE']}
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
            <Icon name="file-pdf-box" size={80} color="#FFFFFF" />
          </View>
        </LinearGradient>

        {/* PDF Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.titleSection}>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>{pdf.title}</Text>
              <Text style={styles.category}>{pdf.category}</Text>
            </View>
            <TouchableOpacity onPress={handleBookmark}>
              <Icon
                name={isCurrentlyBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={32}
                color={isCurrentlyBookmarked ? '#FFD700' : '#6C5CE7'}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.authorSection}>
            <Icon name="account-circle" size={24} color="#6C5CE7" />
            <Text style={styles.author}>{pdf.author}</Text>
          </View>

          <Text style={styles.description}>{pdf.description}</Text>

          {/* Details Toggle */}
          <TouchableOpacity
            style={styles.detailsToggle}
            onPress={() => setShowDetails(!showDetails)}
          >
            <Text style={styles.detailsToggleText}>
              {showDetails ? 'Hide' : 'Show'} PDF Details
            </Text>
            <Icon
              name={showDetails ? 'chevron-up' : 'chevron-down'}
              size={20}
              color="#6C5CE7"
            />
          </TouchableOpacity>

          {/* Details Section */}
          {showDetails && (
            <View style={styles.detailsSection}>
              <View style={styles.detailRow}>
                <Icon name="file-document" size={16} color="#999" />
                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>Pages</Text>
                  <Text style={styles.detailValue}>
                    {pdf.pages ? `${pdf.pages}` : 'N/A'}
                  </Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <Icon name="database" size={16} color="#999" />
                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>File Size</Text>
                  <Text style={styles.detailValue}>
                    {pdf.size ? formatFileSize(pdf.size * 1024 * 1024) : 'N/A'}
                  </Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <Icon name="calendar" size={16} color="#999" />
                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>Uploaded</Text>
                  <Text style={styles.detailValue}>
                    {formatDate(pdf.uploadedDate)}
                  </Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <Icon name="link" size={16} color="#999" />
                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>URL</Text>
                  <Text style={styles.detailValue} numberOfLines={1}>
                    {pdf.url}
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleDownload}
          >
            <LinearGradient
              colors={['#4ECDC4', '#44A08D']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.actionButtonGradient}
            >
              <Icon name="download" size={24} color="#FFFFFF" />
              <Text style={styles.actionButtonText}>Download</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
            <LinearGradient
              colors={['#FF6B6B', '#FF8E53']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.actionButtonGradient}
            >
              <Icon name="whatsapp" size={24} color="#FFFFFF" />
              <Text style={styles.actionButtonText}>Share</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() =>
              Alert.alert('Info', 'PDF viewer would open here in a real app')
            }
          >
            <LinearGradient
              colors={['#6C5CE7', '#A29BFE']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.actionButtonGradient}
            >
              <Icon name="eye" size={24} color="#FFFFFF" />
              <Text style={styles.actionButtonText}>Read</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  scrollContent: {
    flexGrow: 1,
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
  },
  infoCard: {
    marginHorizontal: 24,
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  titleSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  titleContainer: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2C2C2C',
    marginBottom: 8,
  },
  category: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '600',
    backgroundColor: '#6C5CE7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  authorSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  author: {
    fontSize: 13,
    color: '#666666',
    fontWeight: '600',
    marginLeft: 8,
  },
  description: {
    fontSize: 13,
    color: '#999999',
    lineHeight: 20,
    marginBottom: 16,
  },
  detailsToggle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#ECECEC',
  },
  detailsToggleText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6C5CE7',
    marginRight: 8,
  },
  detailsSection: {
    borderTopWidth: 1,
    borderTopColor: '#ECECEC',
    paddingTop: 16,
    marginTop: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailContent: {
    marginLeft: 12,
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    color: '#999999',
    fontWeight: '600',
  },
  detailValue: {
    fontSize: 12,
    color: '#2C2C2C',
    fontWeight: '500',
    marginTop: 2,
  },
  actionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 24,
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
  actionButtonGradient: {
    paddingVertical: 16,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 6,
  },
});

export default PDFViewerScreen;
