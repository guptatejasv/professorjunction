import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Bookmark } from '../types';

interface BookmarkContextType {
  bookmarks: Bookmark[];
  addBookmark: (pdfId: string, userId: string) => Promise<void>;
  removeBookmark: (pdfId: string, userId: string) => Promise<void>;
  isBookmarked: (pdfId: string, userId: string) => boolean;
  loadBookmarks: (userId: string) => Promise<void>;
}

const BookmarkContext = createContext<BookmarkContextType | undefined>(
  undefined,
);

export const BookmarkProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  const bookmarkContext: BookmarkContextType = {
    bookmarks,
    addBookmark: async (pdfId: string, userId: string) => {
      try {
        const newBookmark: Bookmark = {
          id: Math.random().toString(36).substr(2, 9),
          pdfId,
          userId,
          timestamp: Date.now(),
        };

        const updatedBookmarks = [...bookmarks, newBookmark];
        setBookmarks(updatedBookmarks);
        await AsyncStorage.setItem(
          `bookmarks_${userId}`,
          JSON.stringify(updatedBookmarks),
        );
      } catch (error) {
        console.error('Error adding bookmark:', error);
        throw error;
      }
    },
    removeBookmark: async (pdfId: string, userId: string) => {
      try {
        const updatedBookmarks = bookmarks.filter(
          b => !(b.pdfId === pdfId && b.userId === userId),
        );
        setBookmarks(updatedBookmarks);
        await AsyncStorage.setItem(
          `bookmarks_${userId}`,
          JSON.stringify(updatedBookmarks),
        );
      } catch (error) {
        console.error('Error removing bookmark:', error);
        throw error;
      }
    },
    isBookmarked: (pdfId: string, userId: string) => {
      return bookmarks.some(b => b.pdfId === pdfId && b.userId === userId);
    },
    loadBookmarks: async (userId: string) => {
      try {
        const stored = await AsyncStorage.getItem(`bookmarks_${userId}`);
        if (stored) {
          setBookmarks(JSON.parse(stored));
        } else {
          setBookmarks([]);
        }
      } catch (error) {
        console.error('Error loading bookmarks:', error);
      }
    },
  };

  return (
    <BookmarkContext.Provider value={bookmarkContext}>
      {children}
    </BookmarkContext.Provider>
  );
};

export const useBookmark = () => {
  const context = useContext(BookmarkContext);
  if (!context) {
    throw new Error('useBookmark must be used within a BookmarkProvider');
  }
  return context;
};
