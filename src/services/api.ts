/**
 * API Client Service
 * Handles all communication with the backend
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://localhost:5000/api/v1'; // Update with your backend URL

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

class APIClient {
  private client: AxiosInstance;
  private refreshTokenPromise: Promise<string> | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      async config => {
        const token = await AsyncStorage.getItem('accessToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      error => Promise.reject(error),
    );

    // Response interceptor for token refresh
    this.client.interceptors.response.use(
      response => response,
      async error => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            if (!this.refreshTokenPromise) {
              this.refreshTokenPromise = this.refreshAccessToken();
            }

            const newToken = await this.refreshTokenPromise;
            this.refreshTokenPromise = null;

            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            return this.client(originalRequest);
          } catch (refreshError) {
            await this.logout();
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      },
    );
  }

  // ============ AUTH ENDPOINTS ============

  async register(userData: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    studentId?: string;
    course?: string;
    department?: string;
    semester?: string;
  }) {
    try {
      const response = await this.client.post('/auth/register', userData);
      if (response.data.data?.tokens) {
        await this.saveTokens(response.data.data.tokens);
      }
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async login(email: string, password: string) {
    try {
      const response = await this.client.post('/auth/login', {
        email,
        password,
      });
      if (response.data.data?.tokens) {
        await this.saveTokens(response.data.data.tokens);
      }
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async refreshAccessToken(): Promise<string> {
    try {
      const refreshToken = await AsyncStorage.getItem('refreshToken');
      if (!refreshToken) throw new Error('No refresh token available');

      const response = await this.client.post('/auth/refresh-token', {
        refreshToken,
      });

      const newToken = response.data.data?.accessToken;
      if (newToken) {
        await AsyncStorage.setItem('accessToken', newToken);
      }
      return newToken;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async logout() {
    try {
      await this.client.post('/auth/logout');
    } finally {
      await this.clearTokens();
    }
  }

  async forgotPassword(email: string) {
    try {
      const response = await this.client.post('/auth/forgot-password', {
        email,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async resetPassword(email: string, otp: string, newPassword: string) {
    try {
      const response = await this.client.post('/auth/reset-password', {
        email,
        otp,
        newPassword,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // ============ ATTENDANCE ENDPOINTS ============

  async checkIn(latitude: number, longitude: number, accuracy: number) {
    try {
      const response = await this.client.post('/attendance/check-in', {
        latitude,
        longitude,
        accuracy,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async checkOut(latitude: number, longitude: number, accuracy: number) {
    try {
      const response = await this.client.post('/attendance/check-out', {
        latitude,
        longitude,
        accuracy,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getAttendanceHistory(
    page: number = 1,
    limit: number = 10,
    status?: string,
  ) {
    try {
      const response = await this.client.get('/attendance/history', {
        params: { page, limit, status },
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getAttendanceStats() {
    try {
      const response = await this.client.get('/attendance/statistics');
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // ============ AI CHAT ENDPOINTS ============

  async sendChatMessage(message: string, category: string = 'GENERAL') {
    try {
      const response = await this.client.post('/ai/chat', {
        message,
        category,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getChatHistory(page: number = 1, limit: number = 20) {
    try {
      const response = await this.client.get('/ai/history', {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async deleteChatMessage(messageId: string) {
    try {
      const response = await this.client.delete(`/ai/history/${messageId}`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async rateChatMessage(messageId: string, rating: number, feedback?: string) {
    try {
      const response = await this.client.post(`/ai/rate/${messageId}`, {
        rating,
        feedback,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getChatStatistics() {
    try {
      const response = await this.client.get('/ai/statistics');
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // ============ STUDENT ENDPOINTS ============

  async getProfile() {
    try {
      const response = await this.client.get('/students/profile');
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async updateProfile(data: any) {
    try {
      const response = await this.client.put('/students/profile', data);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async changePassword(currentPassword: string, newPassword: string) {
    try {
      const response = await this.client.put('/students/change-password', {
        currentPassword,
        newPassword,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async updatePreferences(preferences: any) {
    try {
      const response = await this.client.put('/students/preferences', {
        preferences,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getLeaderboard(
    page: number = 1,
    limit: number = 100,
    type: string = 'global',
  ) {
    try {
      const response = await this.client.get('/students/leaderboard', {
        params: { page, limit, type },
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getMyRank() {
    try {
      const response = await this.client.get('/students/leaderboard/rank');
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // ============ CURRENT AFFAIRS ENDPOINTS ============

  async getArticles(
    page: number = 1,
    limit: number = 10,
    category?: string,
    search?: string,
  ) {
    try {
      const response = await this.client.get('/current-affairs', {
        params: { page, limit, category, search },
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getArticleDetails(articleId: string) {
    try {
      const response = await this.client.get(`/current-affairs/${articleId}`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getFeaturedArticles() {
    try {
      const response = await this.client.get('/current-affairs/featured');
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getTrendingArticles() {
    try {
      const response = await this.client.get('/current-affairs/trending');
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async bookmarkArticle(articleId: string) {
    try {
      const response = await this.client.post(
        `/current-affairs/${articleId}/bookmark`,
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async removeBookmark(articleId: string) {
    try {
      const response = await this.client.delete(
        `/current-affairs/${articleId}/bookmark`,
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getBookmarks(page: number = 1, limit: number = 10) {
    try {
      const response = await this.client.get('/current-affairs/bookmarks', {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // ============ HELPER METHODS ============

  private async saveTokens(tokens: AuthTokens) {
    try {
      await AsyncStorage.multiSet([
        ['accessToken', tokens.accessToken],
        ['refreshToken', tokens.refreshToken],
      ]);
    } catch (error) {
      console.error('Failed to save tokens:', error);
    }
  }

  private async clearTokens() {
    try {
      await AsyncStorage.multiRemove(['accessToken', 'refreshToken', 'userId']);
    } catch (error) {
      console.error('Failed to clear tokens:', error);
    }
  }

  private handleError(error: any) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.message || error.message || 'An error occurred';
      return {
        message,
        status: error.response?.status,
        data: error.response?.data,
      };
    }
    return error;
  }
}

export default new APIClient();
