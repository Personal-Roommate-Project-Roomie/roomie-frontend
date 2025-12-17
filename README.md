# Roomie Frontend 🎉

A beautiful, animated React Native mobile app for mental wellness with AI companion chat, journaling, progress tracking, and daily reminders.

## Tech Stack

- **Framework**: React Native + Expo
- **Animations**: React Native Reanimated 3 + Gesture Handler + Skia
- **State Management**: Zustand
- **Navigation**: React Navigation
- **TypeScript**: Full type safety
- **Backend**: FastAPI (Python)

## Project Structure

```
src/
├── app/                    # Screen components
│   ├── RootNavigator.tsx   # Navigation setup
│   ├── chat/               # Chat/companion screen
│   ├── journal/            # Journal entries
│   ├── progress/           # Progress tracking & analytics
│   └── reminders/          # Daily check-in reminders
├── components/             # Reusable UI components
│   └── chat/
│       ├── MessageBubble.tsx
│       └── TypingIndicator.tsx
├── animations/             # Animation definitions & presets
├── services/               # API, WebSocket, Notifications
│   ├── api.ts
│   ├── websocket.ts
│   └── notifications.ts
├── store/                  # Zustand state management
│   └── useChatStore.ts
└── utils/                  # Theme, helpers, utilities
    ├── theme.ts
    ├── animations.ts
    └── helpers.ts
```

## Features

### 🤖 Chat Screen

- Real-time AI companion chat
- Emotion detection & dynamic response
- Typing indicators with smooth animations
- Message bubbles with emotion colors
- Optimistic UI updates

### 📝 Journal Screen

- Create & view diary entries
- Emotion tagging
- Rich media support (images, video)
- Entry timestamps
- Quick navigation

### 📈 Progress Screen

- Streak tracking (🔥)
- Points & level system
- Weekly mood trends
- Earned badges
- Weekly insights

### 🔔 Reminders Screen

- Daily check-in notifications
- Customizable reminder times
- Toggle reminders on/off
- Notification settings
- Quick action buttons

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator or Android Emulator (or physical device)

### Installation

```bash
# 1. Navigate to project
cd roomie-frontend

# 2. Install dependencies
npm install

# 3. Start the app
npm start

# 4. Choose platform
# Press 'i' for iOS
# Press 'a' for Android
# Press 'w' for web
```

### Environment Setup

Create a `.env` file:

```env
API_BASE_URL=http://localhost:8000/api
WS_URL=ws://localhost:8000/ws
```

## Key Dependencies

### Animation & Gestures

```json
{
  "react-native-reanimated": "^3.10.0",
  "react-native-gesture-handler": "^2.18.1",
  "@shopify/react-native-skia": "^0.1.214",
  "lottie-react-native": "^6.4.0"
}
```

### Navigation

```json
{
  "@react-navigation/native": "^6.1.17",
  "@react-navigation/native-stack": "^6.9.26",
  "@react-navigation/bottom-tabs": "^6.6.3"
}
```

### State & Performance

```json
{
  "zustand": "^4.5.2",
  "@shopify/flash-list": "^1.6.4"
}
```

## Development Tips

### Running in Development

```bash
# Start with live reload
npm start

# Run on specific platform
npm run ios
npm run android
npm run web
```

### Building for Production

```bash
# Create production build
eas build --platform ios --auto-submit
eas build --platform android
```

### Debugging

- Use Expo DevTools: Press Shift+M in terminal
- Enable React Native Debugger
- Check logs: `expo logs`

## Architecture Highlights

### Modular Services

- **API Service**: RESTful backend communication with error handling
- **WebSocket Service**: Real-time chat & notifications
- **Notifications Service**: Cross-platform alert management

### State Management with Zustand

- Global chat state with message history
- Optimistic UI updates
- Persistent storage ready

### Animation System

- Emotion-based animation presets
- Micro-interactions for user feedback
- Smooth 60fps performance with Reanimated

### Responsive Design

- Flexbox layout system
- Theme-driven colors & spacing
- Adaptive to different screen sizes

## Roadmap

- [ ] Voice message support
- [ ] Handwriting canvas (stylus input)
- [ ] Music integration (Spotify API)
- [ ] Offline sync with Firebase
- [ ] Advanced emotion detection (ML)
- [ ] Social features (share insights)
- [ ] Wearable integration

## Contributing

1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open Pull Request

## Troubleshooting

### Issues with Reanimated

```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules
npm install
```

### Expo connection issues

```bash
# Use tunnel instead of LAN
expo start --tunnel
```

### TypeScript errors

```bash
# Regenerate types
npm run type-check
```

## License

MIT © Roomie Project

## Support

For issues or questions:

- Open an issue on GitHub
- Check documentation
- Join our community Discord

---

Built with ❤️ for mental wellness
