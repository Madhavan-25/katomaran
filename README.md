# Todo App - React Native

A modern, feature-rich todo application built with React Native, following the design specifications from Figma.

## Features

- **Home Dashboard**: Overview of tasks with progress tracking and quick access to different categories
- **Task Management**: Create, edit, delete, and organize tasks with different status levels
- **Calendar View**: Timeline-based calendar with event scheduling and time slot management
- **Task Categories**: Organized task filtering with visual status indicators
- **Modern UI**: Clean, gradient-based design with smooth animations and transitions
- **Cross-Platform**: Works on both iOS and Android devices

## Tech Stack

- **React Native 0.72.6**: Core framework
- **React Navigation 6**: Navigation and routing
- **React Native Vector Icons**: Icon library
- **React Native Linear Gradient**: Gradient backgrounds
- **TypeScript**: Type safety and better development experience

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx
│   ├── SearchBar.tsx
│   ├── TaskCard.tsx
│   ├── CategoryCard.tsx
│   ├── DateSelector.tsx
│   ├── FilterTabs.tsx
│   ├── InputField.tsx
│   └── Button.tsx
├── screens/            # Screen components
│   ├── HomeScreen.tsx
│   ├── TasksScreen.tsx
│   ├── CalendarScreen.tsx
│   ├── AddTaskScreen.tsx
│   ├── EditTaskScreen.tsx
│   └── ProfileScreen.tsx
├── styles/             # Style definitions
│   ├── colors.ts
│   └── typography.ts
└── App.tsx            # Main app component
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. For iOS, install pods:
   ```bash
   cd ios && pod install
   ```

4. Run the application:
   ```bash
   # For iOS
   npm run ios
   
   # For Android
   npm run android
   ```

## Key Components

### Header Component
- Customizable navigation header with menu, title, and profile options
- Consistent styling across all screens

### TaskCard Component
- Visual task representation with status indicators
- Support for different task states (todo, in-progress, completed)
- Interactive menu options for task management

### CategoryCard Component
- Gradient-based category cards for quick navigation
- Customizable icons and titles
- Shadow effects for depth

### DateSelector Component
- Horizontal scrollable date picker
- Visual selection states
- Smooth scrolling experience

### FilterTabs Component
- Horizontal tab navigation for filtering
- Color-coded tabs based on task status
- Smooth selection animations

## Design System

### Colors
- Primary: #458AE5 (Blue)
- Accent: #1BC8D8 (Cyan)
- Success: #0FF490 (Green)
- Warning: #FB8E08 (Orange)
- Error: #F40FBE (Pink)
- Background: #F5F7FA (Light Gray)

### Typography
- Consistent font sizing and weights
- Proper line heights and letter spacing
- Semantic text styles (h1, h2, body1, body2, etc.)

## Features Implementation

### Task Status Management
Tasks support three main states:
- **Todo**: Orange theme (#FB8E08)
- **In Progress**: Green theme (#0FF490)
- **Completed**: Pink theme (#F40FBE)

### Navigation Structure
- Bottom tab navigation with 5 main sections
- Stack navigation for detailed views
- Modal presentations for task actions

### Data Management
- Local state management for task data
- Proper TypeScript interfaces for type safety
- Modular component architecture

## Development Guidelines

### Code Organization
- Components are broken down into small, reusable pieces
- Styles are separated into logical modules
- TypeScript interfaces ensure type safety
- Consistent naming conventions throughout

### Performance Considerations
- Optimized ScrollView implementations
- Proper key props for list items
- Efficient re-rendering with React hooks
- Image optimization and caching

### Accessibility
- Semantic component structure
- Proper touch targets
- Screen reader compatibility
- High contrast color ratios

## Future Enhancements

- Push notifications for task reminders
- Data persistence with AsyncStorage or SQLite
- Task sharing and collaboration features
- Advanced filtering and search capabilities
- Dark mode support
- Offline functionality

## Contributing

1. Follow the existing code structure and naming conventions
2. Ensure TypeScript types are properly defined
3. Test on both iOS and Android platforms
4. Maintain consistent styling with the design system
5. Add proper documentation for new features

## License

This project is licensed under the MIT License.
