import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import CategoryScreen from '../screens/CategoryScreen';
import SearchScreen from '../screens/SearchScreen';
import BookmarksScreen from '../screens/BookmarksScreen';
import DownloadsScreen from '../screens/DownloadsScreen';
import PDFViewerScreen from '../screens/PDFViewerScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ChatScreen from '../screens/ChatScreen';
import AttendanceScreen from '../screens/AttendanceScreen';
import CurrentAffairsScreen from '../screens/CurrentAffairsScreen';
import LeaderboardScreen from '../screens/LeaderboardScreen';
import { useAuth } from '../context/AuthContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const SearchStack = createNativeStackNavigator();
const BookmarkStack = createNativeStackNavigator();
const DownloadStack = createNativeStackNavigator();
const RootStack = createNativeStackNavigator();

// Auth Stack
const AuthNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      animationEnabled: true,
    }}
  >
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen
      name="Signup"
      component={SignupScreen}
      options={{
        animationEnabled: true,
      }}
    />
  </Stack.Navigator>
);

// Home Stack
const HomeStackNavigator = () => (
  <HomeStack.Navigator
    screenOptions={{
      headerShown: false,
      animationEnabled: true,
    }}
  >
    <HomeStack.Screen name="HomeMain" component={HomeScreen} />
    <HomeStack.Screen name="Category" component={CategoryScreen} />
    <HomeStack.Screen name="PDFViewer" component={PDFViewerScreen} />
  </HomeStack.Navigator>
);

// Search Stack
const SearchStackNavigator = () => (
  <SearchStack.Navigator
    screenOptions={{
      headerShown: false,
      animationEnabled: true,
    }}
  >
    <SearchStack.Screen name="SearchMain" component={SearchScreen} />
    <SearchStack.Screen name="PDFViewer" component={PDFViewerScreen} />
  </SearchStack.Navigator>
);

// Bookmarks Stack
const BookmarkStackNavigator = () => (
  <BookmarkStack.Navigator
    screenOptions={{
      headerShown: false,
      animationEnabled: true,
    }}
  >
    <BookmarkStack.Screen name="BookmarksMain" component={BookmarksScreen} />
    <BookmarkStack.Screen name="PDFViewer" component={PDFViewerScreen} />
  </BookmarkStack.Navigator>
);

// Downloads Stack
const DownloadStackNavigator = () => (
  <DownloadStack.Navigator
    screenOptions={{
      headerShown: false,
      animationEnabled: true,
    }}
  >
    <DownloadStack.Screen name="DownloadsMain" component={DownloadsScreen} />
  </DownloadStack.Navigator>
);

// App Tab Navigator
const AppNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#6C5CE7',
      tabBarInactiveTintColor: '#B8B8B8',
      tabBarStyle: {
        backgroundColor: '#FFFFFF',
        borderTopColor: '#ECECEC',
        borderTopWidth: 1,
        elevation: 8,
        height: 60,
        paddingBottom: 8,
      },
      tabBarLabelStyle: {
        fontSize: 10,
        fontWeight: '600',
        marginTop: 4,
      },
    }}
  >
    <Tab.Screen
      name="Home"
      component={HomeStackNavigator}
      options={{
        tabBarLabel: 'Home',
        tabBarIcon: ({ color, size }: { color: string; size: number }) => (
          <Icon name="home" size={size} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="Attendance"
      component={AttendanceScreen}
      options={{
        tabBarLabel: 'Attendance',
        tabBarIcon: ({ color, size }: { color: string; size: number }) => (
          <Icon name="map-marker" size={size} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="Chat"
      component={ChatScreen}
      options={{
        tabBarLabel: 'Chat',
        tabBarIcon: ({ color, size }: { color: string; size: number }) => (
          <Icon name="robot" size={size} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="News"
      component={CurrentAffairsScreen}
      options={{
        tabBarLabel: 'News',
        tabBarIcon: ({ color, size }: { color: string; size: number }) => (
          <Icon name="newspaper" size={size} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="Leaderboard"
      component={LeaderboardScreen}
      options={{
        tabBarLabel: 'Rankings',
        tabBarIcon: ({ color, size }: { color: string; size: number }) => (
          <Icon name="trophy" size={size} color={color} />
        ),
      }}
    />
  </Tab.Navigator>
);

// Root Navigator with Modal
const AppStackNavigator = () => (
  <RootStack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <RootStack.Screen
      name="MainApp"
      component={AppNavigator}
      options={{
        animationEnabled: false,
      }}
    />
    <RootStack.Group screenOptions={{ presentation: 'modal' }}>
      <RootStack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          animationEnabled: true,
        }}
      />
    </RootStack.Group>
  </RootStack.Navigator>
);

// Root Navigator
const RootNavigator = () => {
  const { isLoading, userToken, isSignout } = useAuth();

  if (isLoading) {
    return null; // Or show a splash screen
  }

  return (
    <NavigationContainer>
      {!userToken || isSignout ? <AuthNavigator /> : <AppStackNavigator />}
    </NavigationContainer>
  );
};

export default RootNavigator;
