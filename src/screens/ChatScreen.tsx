/**
 * ChatGPT Chat Screen - Modern AI Assistant Interface
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import apiClient from '../services/api';
import { useAuth } from '../context/AuthContext';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  rating?: number;
  category?: string;
}

interface ChatScreenProps {
  navigation: any;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ navigation }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState('GENERAL');
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [stats, setStats] = useState<any>(null);
  const scrollViewRef = useRef<ScrollView>(null);

  const categories = [
    { name: 'GENERAL', emoji: '💬' },
    { name: 'ACADEMIC', emoji: '📚' },
    { name: 'CURRENT_AFFAIRS', emoji: '📰' },
    { name: 'LIBRARY_ASSISTANCE', emoji: '🏛️' },
  ];

  useEffect(() => {
    loadChatHistory();
    loadStats();
  }, []);

  const loadChatHistory = async () => {
    try {
      const response = await apiClient.getChatHistory(1, 50);
      if (response.success) {
        const formattedMessages = response.data.messages.map((msg: any) => ({
          id: msg._id,
          text: msg.content,
          sender: msg.sender === 'user' ? 'user' : 'ai',
          timestamp: new Date(msg.createdAt),
          rating: msg.rating,
          category: msg.category,
        }));
        setMessages(formattedMessages);
      }
    } catch (error) {
      console.error('Failed to load chat history:', error);
    }
  };

  const loadStats = async () => {
    try {
      const response = await apiClient.getChatStatistics();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
      category,
    };

    setMessages([...messages, userMessage]);
    setInputText('');
    setLoading(true);

    try {
      const response = await apiClient.sendChatMessage(inputText, category);

      if (response.success) {
        const aiMessage: Message = {
          id: Date.now().toString() + '_ai',
          text: response.data.response,
          sender: 'ai',
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, aiMessage]);
      }
    } catch (error: any) {
      const errorMessage: Message = {
        id: Date.now().toString() + '_error',
        text: 'Sorry, I encountered an error. Please try again.',
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }
  };

  const rateMessage = async (messageId: string, rating: number) => {
    try {
      await apiClient.rateChatMessage(messageId, rating);
      setMessages(prev =>
        prev.map(msg => (msg.id === messageId ? { ...msg, rating } : msg)),
      );
    } catch (error) {
      console.error('Failed to rate message:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        {/* Header */}
        <LinearGradient
          colors={['#667EEA', '#764BA2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Icon name="chevron-left" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <View style={styles.headerTitle}>
              <Icon name="robot" size={20} color="#FFFFFF" />
              <Text style={styles.headerText}>AI Assistant</Text>
            </View>
            <TouchableOpacity onPress={loadStats}>
              <Icon name="refresh" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Stats Bar */}
          {stats && (
            <View style={styles.statsBar}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Today</Text>
                <Text style={styles.statValue}>{stats.todayCount || 0}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Remaining</Text>
                <Text style={styles.statValue}>
                  {stats.remainingQueries || 100}
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Tokens</Text>
                <Text style={styles.statValue}>
                  {Math.round((stats.tokenUsage || 0) / 1000)}K
                </Text>
              </View>
            </View>
          )}
        </LinearGradient>

        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        >
          {messages.length === 0 ? (
            <View style={styles.emptyState}>
              <Icon name="robot-happy" size={80} color="#667EEA" />
              <Text style={styles.emptyTitle}>No conversations yet</Text>
              <Text style={styles.emptySubtitle}>
                Start chatting with AI Assistant
              </Text>
            </View>
          ) : (
            messages.map((message, index) => (
              <View
                key={message.id}
                style={[
                  styles.messageWrapper,
                  message.sender === 'user'
                    ? styles.userMessageWrapper
                    : styles.aiMessageWrapper,
                ]}
              >
                {message.sender === 'ai' && (
                  <View style={styles.aiAvatar}>
                    <Icon name="robot" size={20} color="#FFFFFF" />
                  </View>
                )}

                <View
                  style={[
                    styles.messageBubble,
                    message.sender === 'user'
                      ? styles.userBubble
                      : styles.aiBubble,
                  ]}
                >
                  <Text style={styles.messageText}>{message.text}</Text>
                  <Text style={styles.messageTime}>
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Text>
                </View>

                {message.sender === 'ai' && message.rating === undefined && (
                  <View style={styles.ratingButtons}>
                    <TouchableOpacity
                      style={styles.ratingButton}
                      onPress={() => rateMessage(message.id, 1)}
                    >
                      <Icon name="thumb-down" size={16} color="#FF6B6B" />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.ratingButton}
                      onPress={() => rateMessage(message.id, 5)}
                    >
                      <Icon name="thumb-up" size={16} color="#51CF66" />
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ))
          )}

          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#667EEA" />
              <Text style={styles.loadingText}>AI is thinking...</Text>
            </View>
          )}
        </ScrollView>

        {/* Input Area */}
        <View style={styles.inputArea}>
          {/* Category Selector */}
          <View style={styles.categoryContainer}>
            {showCategoryPicker ? (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.categoryList}
              >
                {categories.map(cat => (
                  <TouchableOpacity
                    key={cat.name}
                    style={[
                      styles.categoryButton,
                      category === cat.name && styles.categoryButtonActive,
                    ]}
                    onPress={() => {
                      setCategory(cat.name);
                      setShowCategoryPicker(false);
                    }}
                  >
                    <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
                    <Text
                      style={[
                        styles.categoryName,
                        category === cat.name && styles.categoryNameActive,
                      ]}
                    >
                      {cat.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            ) : (
              <TouchableOpacity
                style={styles.categoryToggle}
                onPress={() => setShowCategoryPicker(true)}
              >
                <Text style={styles.categoryEmoji}>
                  {categories.find(c => c.name === category)?.emoji}
                </Text>
                <Text style={styles.categoryToggleText}>{category}</Text>
                <Icon name="chevron-right" size={16} color="#667EEA" />
              </TouchableOpacity>
            )}
          </View>

          {/* Input Bar */}
          <View style={styles.inputBar}>
            <TextInput
              style={styles.input}
              placeholder="Type your message..."
              placeholderTextColor="#B0B0B0"
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={500}
              editable={!loading}
            />
            <TouchableOpacity
              style={[
                styles.sendButton,
                (loading || !inputText.trim()) && styles.sendButtonDisabled,
              ]}
              onPress={sendMessage}
              disabled={loading || !inputText.trim()}
            >
              <LinearGradient
                colors={
                  loading || !inputText.trim()
                    ? ['#D0D0D0', '#B0B0B0']
                    : ['#667EEA', '#764BA2']
                }
                style={styles.sendButtonGradient}
              >
                <Icon
                  name="send"
                  size={20}
                  color="#FFFFFF"
                  style={{ transform: [{ rotate: '-45deg' }] }}
                />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  flex: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  statsBar: {
    flexDirection: 'row',
    marginTop: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  divider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginHorizontal: 8,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3748',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#718096',
    marginTop: 8,
  },
  messageWrapper: {
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  userMessageWrapper: {
    justifyContent: 'flex-end',
  },
  aiMessageWrapper: {
    justifyContent: 'flex-start',
  },
  aiAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#667EEA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageBubble: {
    maxWidth: '75%',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 16,
  },
  userBubble: {
    backgroundColor: '#667EEA',
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    backgroundColor: '#E8EAED',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#2D3748',
  },
  messageTime: {
    fontSize: 11,
    color: '#718096',
    marginTop: 4,
  },
  ratingButtons: {
    flexDirection: 'row',
    gap: 4,
  },
  ratingButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#667EEA',
    fontWeight: '500',
  },
  inputArea: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  categoryContainer: {
    marginBottom: 8,
  },
  categoryList: {
    flexDirection: 'row',
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    gap: 6,
  },
  categoryButtonActive: {
    backgroundColor: '#667EEA',
  },
  categoryEmoji: {
    fontSize: 16,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#667EEA',
  },
  categoryNameActive: {
    color: '#FFFFFF',
  },
  categoryToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 20,
    gap: 6,
  },
  categoryToggleText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#667EEA',
    flex: 1,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 12,
    gap: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: '#2D3748',
    maxHeight: 100,
  },
  sendButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  sendButtonGradient: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ChatScreen;
