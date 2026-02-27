import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { PDFDocument } from '../types';
import { formatFileSize, formatDate } from '../utils/pdfUtils';

interface PDFCardProps extends TouchableOpacityProps {
  pdf: PDFDocument;
  onPress: () => void;
  isBookmarked?: boolean;
  onBookmarkPress?: () => void;
}

const PDFCard: React.FC<PDFCardProps> = ({
  pdf,
  onPress,
  isBookmarked = false,
  onBookmarkPress,
  ...props
}) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} {...props}>
      <View style={styles.container}>
        <LinearGradient
          colors={['#6C5CE7', '#A29BFE']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientContainer}
        >
          <View style={styles.pdfIcon}>
            <Icon name="file-pdf-box" size={40} color="#FFFFFF" />
          </View>
        </LinearGradient>

        <View style={styles.contentContainer}>
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <Text style={styles.title} numberOfLines={2}>
                {pdf.title}
              </Text>
              <Text style={styles.category}>{pdf.category}</Text>
            </View>
            <TouchableOpacity
              onPress={onBookmarkPress}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Icon
                name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={24}
                color={isBookmarked ? '#FFD700' : '#B8B8B8'}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.author} numberOfLines={1}>
            By {pdf.author}
          </Text>

          <Text style={styles.description} numberOfLines={2}>
            {pdf.description}
          </Text>

          <View style={styles.footer}>
            <View style={styles.footerItem}>
              <Icon name="file-document" size={14} color="#6C5CE7" />
              <Text style={styles.footerText}>
                {pdf.pages ? `${pdf.pages} pages` : 'N/A'}
              </Text>
            </View>
            <View style={styles.footerItem}>
              <Icon name="download" size={14} color="#6C5CE7" />
              <Text style={styles.footerText}>
                {pdf.size ? formatFileSize(pdf.size * 1024 * 1024) : 'N/A'}
              </Text>
            </View>
            <View style={styles.footerItem}>
              <Icon name="calendar" size={14} color="#6C5CE7" />
              <Text style={styles.footerText}>
                {formatDate(pdf.uploadedDate)}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  gradientContainer: {
    width: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pdfIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  titleContainer: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2C2C2C',
    marginBottom: 4,
  },
  category: {
    fontSize: 11,
    color: '#6C5CE7',
    fontWeight: '600',
    backgroundColor: '#F0EBF8',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  author: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 6,
  },
  description: {
    fontSize: 11,
    color: '#999999',
    marginBottom: 8,
    lineHeight: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 10,
    color: '#999999',
    marginLeft: 4,
  },
});

export default PDFCard;
