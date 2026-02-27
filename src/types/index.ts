export interface PDFDocument {
  id: string;
  title: string;
  category: string;
  author: string;
  description: string;
  url: string;
  thumbnail?: string;
  pages?: number;
  size?: number;
  uploadedDate: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  description?: string;
  pdfCount: number;
}

export interface Bookmark {
  id: string;
  pdfId: string;
  userId: string;
  timestamp: number;
}

export interface SearchResult {
  pdfs: PDFDocument[];
  query: string;
  timestamp: number;
}
