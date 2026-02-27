import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isSignout: boolean;
  userToken: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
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

  const authContext: AuthContextType = {
    user,
    isLoading,
    isSignout,
    userToken,
    signIn: async (email: string, password: string) => {
      try {
        setIsLoading(true);
        // Simulate API call
        await new Promise<void>(resolve => setTimeout(resolve, 1000));

        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters');
        }

        const userData: User = {
          id: Math.random().toString(36).substr(2, 9),
          email,
          name: email.split('@')[0],
        };

        const token = 'token_' + Math.random().toString(36);
        await AsyncStorage.setItem('user', JSON.stringify(userData));
        await AsyncStorage.setItem('userToken', token);
        setUser(userData);
        setUserToken(token);
        setIsSignout(false);
      } catch (error) {
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    signUp: async (email: string, password: string, name: string) => {
      try {
        setIsLoading(true);
        // Simulate API call
        await new Promise<void>(resolve => setTimeout(resolve, 1000));

        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters');
        }

        const userData: User = {
          id: Math.random().toString(36).substr(2, 9),
          email,
          name,
        };

        const token = 'token_' + Math.random().toString(36);
        await AsyncStorage.setItem('user', JSON.stringify(userData));
        await AsyncStorage.setItem('userToken', token);
        setUser(userData);
        setUserToken(token);
        setIsSignout(false);
      } catch (error) {
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    signOut: async () => {
      try {
        setIsLoading(true);
        await AsyncStorage.removeItem('user');
        await AsyncStorage.removeItem('userToken');
        setUser(null);
        setUserToken(null);
        setIsSignout(true);
      } catch (error) {
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    restoreToken: async () => {
      try {
        const userToken = await AsyncStorage.getItem('userToken');
        const userData = await AsyncStorage.getItem('user');

        if (userToken && userData) {
          setUser(JSON.parse(userData));
          setUserToken(userToken);
          setIsSignout(false);
        } else {
          setIsSignout(true);
        }
      } catch (error) {
        console.log(error);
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
