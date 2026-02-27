# Professor Junction - Educational PDF Application

> 📚 A sleek, modern React Native application for reading, searching, bookmarking, and sharing educational PDFs

## 🌟 Features

### ✅ Completed Features

- **Authentication System**

  - User login and signup with email/password
  - Secure session management with AsyncStorage
  - Profile screen with user settings

- **PDF Management**

  - Category-wise PDF listing (Mathematics, Physics, Chemistry, Biology, Computer Science, English)
  - Detailed PDF cards with metadata (author, pages, file size, upload date)
  - PDF viewer screen with document information
  - Flexible PDF browsing experience

- **Search Functionality** 🔍

  - Real-time search across all PDFs
  - Search by title, author, category, or description
  - Optimized search results display
  - Clear search functionality

- **Bookmark System** ⭐

  - Save PDFs to your personal bookmark collection
  - Persistent bookmarks using AsyncStorage
  - Quick bookmark toggle from any PDF
  - Dedicated Bookmarks screen

- **Sharing & Download**

  - Share PDFs via WhatsApp with one tap
  - Download PDFs directly to device
  - Share PDF information with custom messages

- **Modern UI Design**
  - Sleek gradient-based interface
  - Modern button and input components
  - Smooth animations and transitions
  - Color-coded categories
  - Responsive layout
  - Professional typography

### 📱 Screens Included

1. **Authentication Screens**

   - Login Screen
   - Signup Screen

2. **Main Application Screens**
   - Home Screen (Dashboard with categories and quick actions)
   - Category Screen (View PDFs by category)
   - Search Screen (Find PDFs with real-time search)
   - Bookmarks Screen (View saved PDFs)
   - Downloads Screen (Manage downloaded files)
   - PDF Viewer Screen (View PDF details and perform actions)
   - Profile Screen (User settings and account management)

## 🎨 Design Highlights

- **Color Palette**

  - Primary Purple: `#6C5CE7`
  - Light Purple: `#A29BFE`
  - Accent Colors: Various gradients for categories
  - Neutral Grays for UI elements

- **Components**

  - ModernButton: Gradient buttons with multiple variants
  - ModernTextInput: Styled input fields with icons
  - PDFCard: Comprehensive PDF display cards
  - CategoryCard: Beautiful category grid items

- **Navigation**
  - Bottom Tab Navigation (Home, Search, Bookmarks, Downloads)
  - Stack Navigation for detailed views
  - Modal presentation for Profile
  - Smooth transitions and animations

## 📁 Project Structure

```
src/
├── screens/              # All screen components
│   ├── LoginScreen.tsx
│   ├── SignupScreen.tsx
│   ├── HomeScreen.tsx
│   ├── CategoryScreen.tsx
│   ├── SearchScreen.tsx
│   ├── BookmarksScreen.tsx
│   ├── DownloadsScreen.tsx
│   ├── PDFViewerScreen.tsx
│   └── ProfileScreen.tsx
│
├── components/          # Reusable UI components
│   ├── ModernButton.tsx
│   ├── ModernTextInput.tsx
│   ├── PDFCard.tsx
│   └── CategoryCard.tsx
│
├── navigation/          # Navigation configuration
│   └── RootNavigator.tsx
│
├── context/             # React Context for state management
│   ├── AuthContext.tsx
│   └── BookmarkContext.tsx
│
├── services/            # API and service calls (placeholder)
│
├── utils/               # Utility functions
│   └── pdfUtils.ts
│
├── data/                # Mock data
│   └── mockData.ts
│
└── types/               # TypeScript interfaces
    └── index.ts
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 22.11.0
- React Native development environment
- Android Studio or Xcode (for native development)
- Expo CLI (optional, for quick development)

### Installation

1. **Install Dependencies**

   ```bash
   cd professorJunction
   npm install
   ```

2. **Install Native Dependencies**

   ```bash
   # For iOS
   cd ios && pod install && cd ..

   # For Android
   # No additional steps needed
   ```

3. **Start the Application**

   ```bash
   # For Android
   npm run android

   # For iOS
   npm run ios

   # Or using React Native CLI
   react-native run-android
   react-native run-ios

   # Or start the Metro bundler
   npm start
   ```

## 📦 Dependencies

### Core Libraries

- **react**: 19.2.3
- **react-native**: 0.84.0
- **react-navigation**: 6.1.17
- **react-native-screens**: 3.29.0
- **react-native-gesture-handler**: 2.14.5

### UI & Styling

- **react-native-linear-gradient**: 2.8.2
- **react-native-vector-icons**: 10.0.3
- **react-native-blur**: 4.4.0

### Data & Storage

- **@react-native-async-storage/async-storage**: 1.21.0
- **react-native-pdf**: 6.7.3
- **axios**: 1.6.0

### File Management

- **react-native-fs**: 2.20.0
- **react-native-share**: 8.2.1
- **@react-native-camera-roll/camera-roll**: 7.5.1

## 👤 Authentication

The app uses local authentication with AsyncStorage. User data is stored locally on the device.

**Demo Credentials:**

- Email: any valid email
- Password: minimum 6 characters

## 📊 Sample Data

The app includes mock data with:

- **6 Categories** with different colors and icons
- **12 Sample PDFs** across all categories
- Realistic metadata (authors, descriptions, file sizes, page counts)

## 🔐 Security Considerations

- Passwords are validated for minimum length
- User tokens are stored securely in AsyncStorage
- Sessions are persistent across app launches
- Bookmarks are user-specific

## 🎯 Future Enhancements

- [ ] Real backend API integration
- [ ] User authentication with JWT
- [ ] Cloud PDF storage (Firebase/AWS)
- [ ] PDF annotations and highlighting
- [ ] Discussion forums per PDF
- [ ] Reading progress tracking
- [ ] Offline PDF access
- [ ] Dark mode support
- [ ] Multiple language support
- [ ] Advanced search filters

## 🐛 Known Limitations

- PDF viewer is currently a placeholder (requires PDF library integration)
- File downloads are simulated
- Search is local only (no backend integration)
- No real authentication backend

## 📝 License

All rights reserved. Professor Junction © 2025

## 👨‍💻 Development

### Coding Standards

- TypeScript for type safety
- Functional components with hooks
- Context API for state management
- Custom hooks for reusable logic
- Consistent component structure

### File Naming

- Components: PascalCase (e.g., `ModernButton.tsx`)
- Utilities: camelCase (e.g., `pdfUtils.ts`)
- Screens: PascalCase (e.g., `HomeScreen.tsx`)

## 📞 Support

For issues and feature requests, please create an issue in the repository.

---

**Made with ❤️ for Education**
