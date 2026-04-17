// src/screens/ChatScreen.tsx

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from 'react-native';
import { colors, spacing, typography, borderRadius, shadows } from '../utils/theme';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatScreenProps {
  navigation: any;
}

const SAMPLE_RESPONSES = {
  food: 'You can find discounted food at restaurants and supermarkets near you. Use the "Find Food" feature to see available options with discounts up to 75%!',
  eligibility:
    'Your eligibility depends on your income, dependents, and employment status. Check your eligibility status in the home screen for details.',
  claim:
    'To claim food: 1) Find a location on the map, 2) Select the food, 3) Generate your QR code, 4) Show it at the restaurant or supermarket!',
  discount:
    'We offer discounts up to 75% depending on availability. Free food is also available for eligible users. Check individual locations for their offers!',
  help: 'I can help you with: finding food, understanding eligibility, claiming food, and more. What would you like to know?'
};

export const ChatScreen: React.FC<ChatScreenProps> = ({ navigation }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi! I\'m ZeroBite AI Assistant. How can I help you today? I can answer questions about finding food, discounts, eligibility, and more!',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const getResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Simple keyword matching for demo
    if (
      lowerMessage.includes('food') ||
      lowerMessage.includes('find') ||
      lowerMessage.includes('nearby') ||
      lowerMessage.includes('restaurant') ||
      lowerMessage.includes('supermarket')
    ) {
      return SAMPLE_RESPONSES.food;
    }

    if (
      lowerMessage.includes('eligible') ||
      lowerMessage.includes('eligibility') ||
      lowerMessage.includes('qualify')
    ) {
      return SAMPLE_RESPONSES.eligibility;
    }

    if (lowerMessage.includes('claim') || lowerMessage.includes('qr')) {
      return SAMPLE_RESPONSES.claim;
    }

    if (
      lowerMessage.includes('discount') ||
      lowerMessage.includes('price') ||
      lowerMessage.includes('free')
    ) {
      return SAMPLE_RESPONSES.discount;
    }

    if (lowerMessage.includes('help') || lowerMessage.includes('what')) {
      return SAMPLE_RESPONSES.help;
    }

    return 'That\'s a great question! I\'m still learning. Try asking me about: food, discounts, eligibility, or how to claim food. You can also visit the FAQ section for more help.';
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getResponse(inputText),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsLoading(false);
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 500);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background
    },
    messagesContainer: {
      flex: 1,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md
    },
    messageGroup: {
      marginBottom: spacing.md,
      flexDirection: 'row',
      alignItems: 'flex-end'
    },
    userMessageGroup: {
      justifyContent: 'flex-end'
    },
    botMessageGroup: {
      justifyContent: 'flex-start'
    },
    messageBubble: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: borderRadius.lg,
      maxWidth: '80%'
    },
    userBubble: {
      backgroundColor: colors.primary,
      ...shadows.sm
    },
    botBubble: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border
    },
    messageText: {
      fontSize: 14,
      lineHeight: 20,
      fontFamily: 'Inter'
    },
    userText: {
      color: colors.background,
      ...typography.body
    },
    botText: {
      color: colors.text,
      ...typography.body
    },
    timestamp: {
      fontSize: 11,
      color: colors.textLight,
      marginTop: spacing.xs,
      fontFamily: 'Inter'
    },
    inputContainer: {
      flexDirection: 'row',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      gap: spacing.sm
    },
    inputField: {
      flex: 1,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: borderRadius.lg,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      fontSize: 14,
      fontFamily: 'Inter',
      color: colors.text
    },
    sendButton: {
      width: 44,
      height: 44,
      borderRadius: borderRadius.lg,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      ...shadows.md
    },
    sendButtonText: {
      fontSize: 20
    },
    typingIndicator: {
      flexDirection: 'row',
      gap: spacing.xs,
      paddingLeft: spacing.md
    },
    typingDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.textLight
    }
  });

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={({ item }) => (
            <View
              style={[
                styles.messageGroup,
                item.sender === 'user' ? styles.userMessageGroup : styles.botMessageGroup
              ]}
            >
              <View
                style={[
                  styles.messageBubble,
                  item.sender === 'user' ? styles.userBubble : styles.botBubble
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    item.sender === 'user' ? styles.userText : styles.botText
                  ]}
                >
                  {item.text}
                </Text>
                <Text style={styles.timestamp}>{formatTime(item.timestamp)}</Text>
              </View>
            </View>
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messagesContainer}
          scrollEnabled={true}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        />

        {isLoading && (
          <View style={styles.inputContainer}>
            <View style={styles.typingIndicator}>
              <View style={styles.typingDot} />
              <View style={[styles.typingDot, { opacity: 0.7 }]} />
              <View style={[styles.typingDot, { opacity: 0.4 }]} />
            </View>
          </View>
        )}

        {!isLoading && (
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputField}
              placeholder="Ask me anything..."
              placeholderTextColor={colors.textLight}
              value={inputText}
              onChangeText={setInputText}
              editable={!isLoading}
              multiline
            />
            <TouchableOpacity
              style={styles.sendButton}
              onPress={handleSendMessage}
              disabled={!inputText.trim() || isLoading}
              activeOpacity={0.7}
            >
              <Text style={styles.sendButtonText}>➤</Text>
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
