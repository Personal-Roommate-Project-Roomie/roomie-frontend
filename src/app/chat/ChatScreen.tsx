import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Keyboard,
  Text,
} from 'react-native';
import Animated, {
  FadeInUp,
  FadeInDown,
  BounceIn,
} from 'react-native-reanimated';
import { useChatStore, type Message } from '../../store/useChatStore';
import MessageBubble from '../../components/chat/MessageBubble';
import TypingIndicator from '../../components/chat/TypingIndicator';
import { theme } from '../../utils/theme';

export default function ChatScreen() {
  const { messages, addMessage } = useChatStore();
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const listRef = useRef<FlatList<Message>>(null);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    addMessage({
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: Date.now(),
      emotion: 'neutral',
    });

    setInputValue('');
    Keyboard.dismiss();
    setIsLoading(true);

    // Simulate AI response delay
    setTimeout(() => {
      addMessage({
        id: (Date.now() + 1).toString(),
        text: 'I hear you. That sounds really important. How are you feeling about this?',
        sender: 'ai',
        timestamp: Date.now(),
        emotion: 'calm',
      });
      setIsLoading(false);
    }, 1200);

    listRef.current?.scrollToEnd({ animated: true });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={styles.header}
        entering={FadeInDown.duration(400)}
      >
        <Text style={styles.headerTitle}>Roomie</Text>
        <Text style={styles.headerSubtitle}>Your AI Companion</Text>
      </Animated.View>

      <View style={styles.chatContainer}>
        <FlatList
          ref={listRef}
          data={messages}
          renderItem={({ item, index }: { item: Message; index: number }) => (
            <Animated.View entering={BounceIn.delay(index * 50)}>
              <MessageBubble message={item} />
            </Animated.View>
          )}
          keyExtractor={(item: Message) => item.id}
          scrollEnabled
          contentContainerStyle={styles.messageList}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>Welcome to Roomie! 👋</Text>
              <Text style={styles.emptySubtitle}>
                Start a conversation. I'm here to listen.
              </Text>
            </View>
          }
        />
        {isLoading && <TypingIndicator />}
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type your thoughts..."
          placeholderTextColor={theme.colors.textTertiary}
          value={inputValue}
          onChangeText={setInputValue}
          multiline
          editable={!isLoading}
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            (!inputValue.trim() || isLoading) && styles.sendButtonDisabled,
          ]}
          onPress={handleSendMessage}
          disabled={!inputValue.trim() || isLoading}
        >
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerTitle: {
    fontSize: theme.typography.sizes['2xl'],
    fontWeight: '700',
    color: theme.colors.primary,
  },
  headerSubtitle: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  chatContainer: {
    flex: 1,
  },
  messageList: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
  },
  emptyTitle: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: theme.typography.sizes.base,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: theme.spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    gap: theme.spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: theme.colors.background,
    color: theme.colors.textPrimary,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    fontSize: theme.typography.sizes.base,
    borderWidth: 1,
    borderColor: theme.colors.border,
    maxHeight: 120,
  },
  sendButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
    justifyContent: 'center',
    minWidth: 60,
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  sendButtonText: {
    color: theme.colors.background,
    fontWeight: '600',
    fontSize: theme.typography.sizes.base,
  },
});
