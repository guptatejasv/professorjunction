import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../services/api';

interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  studentId?: string;
  course?: string;
  department?: string;
  semester?: string;
  totalHours?: number;
  attendancePercentage?: number;
  points?: number;
  level?: number;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isSignout: boolean;
  userToken: string | null;
  error: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (data: any) => Promise<void>;
  signOut: () => Promise<void>;
  restoreToken: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSignout, setIsSignout] = useState(false);
  const [userToken, setUserToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const authContext: AuthContextType = {
    user,
    isLoading,
    isSignout,
    userToken,
    error,
    signIn: async (email: string, password: string) => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await apiClient.login(email, password);

        if (response.success) {
          const userData: User = response.data.user;
          await AsyncStorage.setItem('user', JSON.stringify(userData));
          setUser(userData);
          setUserToken(response.data.tokens?.accessToken);
          setIsSignout(false);
        } else {
          throw new Error(response.message || 'Login failed');
        }
      } catch (err: any) {
        const errorMessage = err.message || 'Login failed. Please try again.';
        setError(errorMessage);
        throw new Error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    },
    signUp: async (data: any) => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await apiClient.register(data);

        if (response.success) {
          const userData: User = response.data.user;
          await AsyncStorage.setItem('user', JSON.stringify(userData));
          setUser(userData);
          setUserToken(response.data.tokens?.accessToken);
          setIsSignout(false);
        } else {
          throw new Error(response.message || 'Registration failed');
        }
      } catch (err: any) {
        const errorMessage =
          err.message || 'Registration failed. Please try again.';
        setError(errorMessage);
        throw new Error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    },
    signOut: async () => {
      try {
        setIsLoading(true);
        await apiClient.logout();
        await AsyncStorage.removeItem('user');
        setUser(null);
        setUserToken(null);
        setIsSignout(true);
      } catch (err: any) {
        console.error('Logout error:', err);
      } finally {
        setIsLoading(false);
      }
    },
    restoreToken: async () => {
      try {
        const userToken = await AsyncStorage.getItem('accessToken');
        const userData = await AsyncStorage.getItem('user');

        if (userToken && userData) {
          setUser(JSON.parse(userData));
          setUserToken(userToken);
          setIsSignout(false);
        } else {
          setIsSignout(true);
        }
      } catch (error) {
        console.log('Token restore error:', error);
        setIsSignout(true);
      } finally {
        setIsLoading(false);
      }
    },
  };

  useEffect(() => {
    authContext.restoreToken();
  }, []);

  return (
    <AuthContext.Provider value={authContext}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
