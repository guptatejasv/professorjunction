/**
 * Leaderboard Screen - Rankings & Gamification
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import apiClient from '../services/api';
import { useAuth } from '../context/AuthContext';

interface StudentRank {
  _id: string;
  name: string;
  rank: number;
  points: number;
  level: number;
  totalHours: number;
  department?: string;
  course?: string;
  streak?: number;
  avatar?: string;
  achievements?: string[];
}

interface LeaderboardScreenProps {
  navigation: any;
}

const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({
  navigation,
}) => {
  const { user } = useAuth();
  const [students, setStudents] = useState<StudentRank[]>([]);
  const [myRank, setMyRank] = useState<StudentRank | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeType, setActiveType] = useState<
    'global' | 'department' | 'course'
  >('global');

  useEffect(() => {
    loadLeaderboard();
    loadMyRank();
  }, [activeType]);

  const loadLeaderboard = async () => {
    try {
      setLoading(true);
      const response = await apiClient.getLeaderboard(1, 100, activeType);
      if (response.success) {
        setStudents(response.data.students || []);
      }
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMyRank = async () => {
    try {
      const response = await apiClient.getMyRank();
      if (response.success) {
        setMyRank(response.data);
      }
    } catch (error) {
      console.error('Failed to load my rank:', error);
    }
  };

  const getLevelColor = (level: number) => {
    if (level >= 5) return '#FFD700';
    if (level >= 4) return '#C0C0C0';
    if (level >= 3) return '#CD7F32';
    if (level >= 2) return '#667EEA';
    return '#FF6B6B';
  };

  const getLevelName = (level: number) => {
    const names = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];
    return names[Math.min(level - 1, 4)] || 'Master';
  };

  const getMedalIcon = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return rank <= 10 ? '⭐' : '';
  };

  const renderStudentItem = (item: StudentRank, index: number) => (
    <View
      key={item._id}
      style={[styles.rankItem, index < 3 && styles.rankItemHighlight]}
    >
      <View style={styles.rankItemLeft}>
        <View style={[styles.rankBadge, index < 3 && styles.rankBadgeTop3]}>
          <Text style={styles.rankNumber}>
            {getMedalIcon(item.rank)} {item.rank}
          </Text>
        </View>

        <View style={styles.studentInfo}>
          <Text style={styles.studentName} numberOfLines={1}>
            {item.name}
          </Text>
          {item.department && (
            <Text style={styles.studentDept}>{item.department}</Text>
          )}
        </View>
      </View>

      <View style={styles.rankItemRight}>
        <View style={styles.levelBadge}>
          <View
            style={[
              styles.levelCircle,
              { backgroundColor: getLevelColor(item.level) },
            ]}
          >
            <Text style={styles.levelText}>L{item.level}</Text>
          </View>
        </View>

        <View style={styles.pointsContainer}>
          <Icon name="star" size={14} color="#FFD93D" />
          <Text style={styles.pointsText}>{item.points}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#FFD93D', '#FFC107']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="chevron-left" size={24} color="#2D3748" />
          </TouchableOpacity>
          <View style={styles.headerTitle}>
            <Icon name="trophy" size={20} color="#2D3748" />
            <Text style={styles.headerText}>Leaderboard</Text>
          </View>
          <TouchableOpacity onPress={loadLeaderboard}>
            <Icon name="refresh" size={20} color="#2D3748" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* My Rank Card */}
        {myRank && (
          <LinearGradient
            colors={['#667EEA', '#764BA2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.myRankCard}
          >
            <View style={styles.myRankContent}>
              <View style={styles.myRankLeft}>
                <View
                  style={[
                    styles.myRankBadge,
                    { backgroundColor: getLevelColor(myRank.level) },
                  ]}
                >
                  <Text style={styles.myRankNumber}>{myRank.rank}</Text>
                </View>
                <View>
                  <Text style={styles.myRankLabel}>Your Rank</Text>
                  <Text style={styles.myRankName}>{myRank.name}</Text>
                </View>
              </View>
              <View style={styles.myRankRight}>
                <View style={styles.myRankStat}>
                  <Text style={styles.myRankStatValue}>{myRank.points}</Text>
                  <Text style={styles.myRankStatLabel}>Points</Text>
                </View>
                <View style={styles.myRankStat}>
                  <Text style={styles.myRankStatValue}>L{myRank.level}</Text>
                  <Text style={styles.myRankStatLabel}>Level</Text>
                </View>
              </View>
            </View>
          </LinearGradient>
        )}

        {/* Type Selector */}
        <View style={styles.typeSelector}>
          {(['global', 'department', 'course'] as const).map(type => (
            <TouchableOpacity
              key={type}
              style={[
                styles.typeButton,
                activeType === type && styles.typeButtonActive,
              ]}
              onPress={() => setActiveType(type)}
            >
              <Text
                style={[
                  styles.typeButtonText,
                  activeType === type && styles.typeButtonTextActive,
                ]}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Achievement Showcase */}
        <View style={styles.achievementSection}>
          <View style={styles.achievementHeader}>
            <Icon name="medal" size={18} color="#FFD93D" />
            <Text style={styles.achievementTitle}>Achievements</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.achievementList}
          >
            {[
              { icon: '🏆', name: 'Champion', desc: 'Rank #1' },
              { icon: '🔥', name: 'Hot Streak', desc: '30+ days' },
              { icon: '📚', name: 'Knowledge Seeker', desc: '100 AI chats' },
              { icon: '⏰', name: 'Night Owl', desc: '100h study' },
              { icon: '⭐', name: 'Superstar', desc: '5000+ points' },
            ].map((achievement, index) => (
              <View key={index} style={styles.achievementBadge}>
                <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                <Text style={styles.achievementName}>{achievement.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Leaderboard List */}
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#FFD93D" />
          </View>
        ) : (
          <View style={styles.leaderboardContainer}>
            <Text style={styles.leaderboardTitle}>
              {activeType === 'global'
                ? 'Global Rankings'
                : activeType === 'department'
                ? 'Department Rankings'
                : 'Course Rankings'}
            </Text>
            {students.length === 0 ? (
              <Text style={styles.emptyText}>No data available</Text>
            ) : (
              students.map((student, index) =>
                renderStudentItem(student, index),
              )
            )}
          </View>
        )}

        {/* Gamification Info */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>How to Rank Up?</Text>

          <View style={styles.infoCard}>
            <View style={styles.infoItem}>
              <View style={styles.infoIcon}>
                <Icon name="check-circle" size={20} color="#51CF66" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Check In</Text>
                <Text style={styles.infoValue}>+10 points</Text>
              </View>
            </View>

            <View style={styles.infoItem}>
              <View style={styles.infoIcon}>
                <Icon name="clock" size={20} color="#FF6B6B" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>1 Hour Study</Text>
                <Text style={styles.infoValue}>+5 points</Text>
              </View>
            </View>

            <View style={styles.infoItem}>
              <View style={styles.infoIcon}>
                <Icon name="robot" size={20} color="#667EEA" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>AI Query</Text>
                <Text style={styles.infoValue}>+2 points</Text>
              </View>
            </View>

            <View style={styles.infoItem}>
              <View style={styles.infoIcon}>
                <Icon name="newspaper" size={20} color="#764BA2" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Read Article</Text>
                <Text style={styles.infoValue}>+1 point</Text>
              </View>
            </View>
          </View>

          <View style={styles.levelsCard}>
            <Text style={styles.levelsTitle}>Levels</Text>
            <View style={styles.levelsList}>
              {[1, 2, 3, 4, 5].map(level => (
                <View key={level} style={styles.levelItem}>
                  <View
                    style={[
                      styles.levelItemBadge,
                      { backgroundColor: getLevelColor(level) },
                    ]}
                  >
                    <Text style={styles.levelItemText}>L{level}</Text>
                  </View>
                  <Text style={styles.levelItemName}>
                    {getLevelName(level)}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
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
    color: '#2D3748',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  myRankCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  myRankContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  myRankLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  myRankBadge: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  myRankNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  myRankLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  myRankName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 2,
  },
  myRankRight: {
    flexDirection: 'row',
    gap: 16,
  },
  myRankStat: {
    alignItems: 'center',
  },
  myRankStatValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  myRankStatLabel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 2,
  },
  typeSelector: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#FFD93D',
    borderColor: '#FFD93D',
  },
  typeButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#718096',
  },
  typeButtonTextActive: {
    color: '#2D3748',
  },
  achievementSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  achievementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
  },
  achievementList: {
    flexDirection: 'row',
  },
  achievementBadge: {
    alignItems: 'center',
    marginRight: 12,
  },
  achievementIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  achievementName: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2D3748',
    textAlign: 'center',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  leaderboardContainer: {
    marginBottom: 16,
  },
  leaderboardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 12,
  },
  rankItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#E0E0E0',
  },
  rankItemHighlight: {
    borderLeftColor: '#FFD93D',
    backgroundColor: '#FFFBF0',
  },
  rankItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  rankBadge: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rankBadgeTop3: {
    backgroundColor: '#FFD93D',
  },
  rankNumber: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D3748',
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2D3748',
  },
  studentDept: {
    fontSize: 11,
    color: '#718096',
    marginTop: 2,
  },
  rankItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  levelBadge: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  pointsText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2D3748',
  },
  infoSection: {
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#718096',
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2D3748',
    marginTop: 2,
  },
  levelsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
  },
  levelsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 12,
  },
  levelsList: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  levelItem: {
    alignItems: 'center',
    gap: 4,
  },
  levelItemBadge: {
    width: 44,
    height: 44,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelItemText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  levelItemName: {
    fontSize: 10,
    color: '#718096',
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: '#718096',
    paddingVertical: 20,
  },
});

export default LeaderboardScreen;
