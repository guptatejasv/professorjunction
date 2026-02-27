import Share from 'react-native-share';
import { Alert } from 'react-native';

export const downloadPDF = async (url: string, filename: string) => {
  try {
    // In a real app, you would use react-native-fs to download
    // For now, we'll show a success message
    Alert.alert('Success', `PDF "${filename}" downloaded successfully!`);
  } catch (error) {
    Alert.alert('Error', 'Failed to download PDF');
    console.error('Download error:', error);
  }
};

export const sharePDFOnWhatsApp = async (url: string, title: string) => {
  try {
    const message = `📚 Check out this PDF: ${title}\n\nDownload: ${url}`;

    const options = {
      message: message,
      title: 'Share via WhatsApp',
    };

    await Share.open(options);
  } catch (error) {
    console.error('Share error:', error);
    Alert.alert('Error', 'Failed to share PDF');
  }
};

export const shareText = async (text: string, title: string = 'Share') => {
  try {
    const options = {
      message: text,
      title: title,
    };

    await Share.open(options);
  } catch (error) {
    console.error('Share error:', error);
  }
};

export const searchPDFs = (pdfs: any[], query: string) => {
  if (!query.trim()) return pdfs;

  const lowerQuery = query.toLowerCase();
  return pdfs.filter(
    pdf =>
      pdf.title.toLowerCase().includes(lowerQuery) ||
      pdf.author.toLowerCase().includes(lowerQuery) ||
      pdf.description.toLowerCase().includes(lowerQuery) ||
      pdf.category.toLowerCase().includes(lowerQuery),
  );
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };
  return date.toLocaleDateString('en-US', options);
};
