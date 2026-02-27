# 🎨 Professor Junction - UI Components & Design System

## Color Palette

### Primary Colors

```
Primary Purple:     #6C5CE7  (Main brand color)
Light Purple:       #A29BFE  (Lighter variant)
Dark Text:          #2C2C2C  (Primary text)
Light Gray:         #B8B8B8  (Secondary text)
```

### Category Colors

```
Mathematics:        #FF6B6B  (Red)
Physics:            #4ECDC4  (Teal)
Chemistry:          #FFE66D  (Yellow)
Biology:            #95E1D3  (Mint)
Computer Science:   #6C5CE7  (Purple)
English:            #A29BFE  (Lavender)
```

### Semantic Colors

```
Success:            #44A08D  (Green)
Warning:            #FFD93D  (Gold)
Error:              #FF6B6B  (Red)
Background:         #FAFAFA  (Light Gray)
Surface:            #FFFFFF  (White)
Border:             #ECECEC  (Light Border)
```

---

## Typography

### Font Weights

```
Regular:            400 (Body text)
Medium:             500 (Subheadings)
Semibold:           600 (Labels, captions)
Bold:               700 (Headings, titles)
```

### Font Sizes

```
Extra Large:        28px (Screen headers)
Large:              24px (Section titles)
Medium:             18px (Subsection titles)
Regular:            16px (Body text)
Small:              14px (Standard UI text)
Tiny:               12px (Captions, metadata)
Mini:               11px (Small labels)
```

---

## Component Library

### 1. ModernButton

**Purpose**: Primary call-to-action button with gradient support

**Variants**:

- `primary`: Full gradient with white text
- `secondary`: Light background with colored text
- `outline`: Transparent with border

**Sizes**:

- `small`: 10px vertical padding
- `medium`: 14px vertical padding (default)
- `large`: 18px vertical padding

**Props**:

```typescript
interface ModernButtonProps {
  label: string; // Button text
  onPress: () => void; // Click handler
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean; // Disabled state
  loading?: boolean; // Show loading spinner
  style?: ViewStyle; // Custom styling
  textStyle?: TextStyle; // Custom text styling
}
```

**Usage**:

```typescript
<ModernButton
  label="Login"
  onPress={handleLogin}
  variant="primary"
  size="large"
  loading={isLoading}
/>
```

---

### 2. ModernTextInput

**Purpose**: Styled text input with icons and focus states

**Features**:

- Auto-focus indicator
- Built-in icon support
- Clear button functionality
- Placeholder with custom color
- Smooth focus animations

**Props**:

```typescript
interface ModernTextInputProps {
  placeholder: string; // Input hint
  value: string; // Current value
  onChangeText: (text: string) => void;
  icon?: string; // Material icon name
  secureTextEntry?: boolean; // Hide input (password)
  style?: ViewStyle; // Container style
  inputStyle?: TextStyle; // Input style
  onClear?: () => void; // Clear button handler
}
```

**Usage**:

```typescript
<ModernTextInput
  placeholder="Email Address"
  value={email}
  onChangeText={setEmail}
  icon="email"
  onClear={() => setEmail('')}
/>
```

---

### 3. PDFCard

**Purpose**: Display PDF with metadata and quick actions

**Features**:

- Gradient background with PDF icon
- PDF metadata (author, category, description)
- File information (pages, size, upload date)
- Bookmark toggle button
- Responsive layout

**Props**:

```typescript
interface PDFCardProps {
  pdf: PDFDocument;
  onPress: () => void; // Navigate to viewer
  isBookmarked?: boolean; // Bookmark state
  onBookmarkPress?: () => void; // Toggle bookmark
}
```

**Usage**:

```typescript
<PDFCard
  pdf={selectedPdf}
  onPress={() => navigation.navigate('PDFViewer', { pdf: selectedPdf })}
  isBookmarked={bookmarks.includes(selectedPdf.id)}
  onBookmarkPress={() => toggleBookmark(selectedPdf.id)}
/>
```

---

### 4. CategoryCard

**Purpose**: Display category with icon and PDF count

**Features**:

- Gradient background
- Category icon in circle background
- PDF count badge
- Touch feedback
- Responsive sizing

**Props**:

```typescript
interface CategoryCardProps {
  category: Category;
  onPress: () => void;
  itemCount?: number;
}
```

**Usage**:

```typescript
<CategoryCard
  category={mathematics}
  onPress={() => navigation.navigate('Category', { category: mathematics })}
  itemCount={2}
/>
```

---

## Screen Layouts

### Authentication Screens (Login/Signup)

```
┌─────────────────────┐
│   Header Gradient   │  (Full-width gradient banner)
│   [Icon + Title]    │
└─────────────────────┘
│                     │
│   Form Container    │  (Centered content)
│  • Title            │
│  • Subtitle         │
│  • Input Fields     │
│  • Action Button    │
│  • Divider          │
│  • Link             │
│                     │
└─────────────────────┘
```

### Home Screen

```
┌─────────────────────┐
│  Header Gradient    │  (Welcome message + profile)
│  [Greeting]         │
└─────────────────────┘
┌─────────────────────┐
│  Quick Actions      │  (3 gradient buttons in row)
│ [Search][Bookmark]  │
│ [Downloads]         │
└─────────────────────┘
┌─────────────────────┐
│ Section Title       │  (Categories grid)
├─────────┬───────────┤
│ Category│ Category  │
│ Card    │ Card      │
├─────────┼───────────┤
│ Category│ Category  │
│ Card    │ Card      │
│ ...     │ ...       │
└─────────┴───────────┘
```

### Content Lists (Category/Search/Bookmarks)

```
┌─────────────────────┐
│  Header Gradient    │  (Title + info)
│  [Icon + Label]     │
└─────────────────────┘
┌─────────────────────┐
│                     │
│   PDF List Items    │  (Scrollable FlatList)
│  [PDF Card 1]       │
│  [PDF Card 2]       │
│  [PDF Card 3]       │
│  ...                │
│                     │
└─────────────────────┘
```

### PDF Viewer Screen

```
┌─────────────────────┐
│  Header Gradient    │  (PDF icon)
│  [Back Button]      │
└─────────────────────┘
┌─────────────────────┐
│  Info Card          │  (PDF metadata)
│  • Title            │
│  • Category Badge   │
│  • Author           │
│  • Description      │
│  • Details Toggle   │
│  • Details Content  │
└─────────────────────┘
┌─────────────────────┐
│  Action Buttons     │  (3 gradient buttons)
│ [Download][Share]   │
│ [Read]              │
└─────────────────────┘
```

### Navigation

```
Tab Bar (Bottom)
┌────────┬────────┬────────┬────────┐
│ Home   │ Search │ Book   │ Down   │
│ 🏠     │ 🔍     │ mark ⭐│ load📥 │
└────────┴────────┴────────┴────────┘
```

---

## Spacing & Sizing Guide

### Padding

```
Extra Small:  4px
Small:        8px
Medium:       12px
Standard:     16px
Large:        24px
XLarge:       32px
```

### Border Radius

```
Small:    4px  (Subtle corners)
Medium:   8px  (Standard corners)
Large:    12px (Rounded buttons)
XLarge:   16px (Large cards)
Full:     20+ (Circular elements)
```

### Shadows & Elevation

```
Elevation 0:  No shadow
Elevation 2:  Light shadow (cards)
Elevation 4:  Medium shadow (prominent cards)
Elevation 8:  Heavy shadow (modals, key elements)
```

---

## Animation Standards

### Button Interactions

- Tap feedback: `activeOpacity={0.7}`
- Press duration: Instant
- Release animation: Smooth

### Screen Transitions

- Standard: `animationEnabled: true`
- Duration: 300-500ms
- Type: Default slide (from right)

### List Items

- No scroll animation (fluid)
- Tap feedback on items
- Smooth list updates

---

## Accessibility Features

### Touch Targets

- Minimum size: 44x44 points
- Adequate spacing between interactive elements
- Hit slop for small icons: `hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}`

### Color Contrast

- Text on white: Pass WCAG AA standard
- Gradients: Chosen for readability

### Text

- Maximum line length: Readable
- Sufficient font sizes
- Clear visual hierarchy

---

## Dark Mode Considerations

Currently: Light theme only
Future: Add dark mode support using:

- React Native's `useColorScheme()`
- Context-based theme switching
- Alternative color definitions

---

## Icon Library

Using **react-native-vector-icons/MaterialCommunityIcons**

### Common Icons Used

```
book-open-variant      Home/app icon
calendar               Date/upload info
account-circle         User/profile
magnify                Search
bookmark               Bookmark save
bookmark-outline       Bookmark empty
download               Download files
file-pdf-box           PDF document
file-document          Document reference
email                  Email input
lock                   Password input
logout                 Sign out
eye                    View/read
whatsapp               Share on WhatsApp
```

---

## Responsive Design

### Mobile First Approach

- Designed for 375-812px width (iPhone standard)
- Scales up for larger devices
- FlatList for infinite scrolling
- Tab navigator for mobile navigation

### Layout Adjustments

```typescript
// Dynamic sizing
const screenWidth = Dimensions.get('window').width;
const cardWidth = (screenWidth - 48) / 2; // 2-column grid with padding
```

---

## Performance Optimizations

### List Rendering

- Use `FlatList` with `keyExtractor`
- Memoization for card components
- Avoid inline function creation

### Image/Icon Loading

- Lightweight vector icons
- No heavy image processing
- Lazy loading for content

---

## Component Files Reference

| Component     | File                             | Variants                    |
| ------------- | -------------------------------- | --------------------------- |
| Modern Button | `components/ModernButton.tsx`    | primary, secondary, outline |
| Text Input    | `components/ModernTextInput.tsx` | default                     |
| PDF Card      | `components/PDFCard.tsx`         | default                     |
| Category Card | `components/CategoryCard.tsx`    | default                     |

---

## Theming (Future)

Ready for theme customization:

```typescript
// Proposed theme structure
const themes = {
  light: {
    primary: '#6C5CE7',
    background: '#FAFAFA',
    surface: '#FFFFFF',
    text: '#2C2C2C',
    // ... more colors
  },
  dark: {
    primary: '#8B7FFF',
    background: '#1A1A1A',
    surface: '#2C2C2C',
    text: '#FFFFFF',
    // ... more colors
  },
};
```

---

## Best Practices

1. **Use Context for colors** (future)
2. **Consistent spacing**: Use defined spacing scale
3. **Reuse components**: Don't duplicate UI code
4. **Type safety**: Always use TypeScript interfaces
5. **Accessibility**: Test with screen readers
6. **Performance**: Optimize re-renders with memoization

---

**Design System Version**: 1.0
**Last Updated**: February 2025
**Status**: Production Ready ✅
