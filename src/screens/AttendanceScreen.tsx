/**
 * GPS Attendance Screen - Location-based Check-In/Out
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  ScrollView,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import apiClient from '../services/api';
import { useAuth } from '../context/AuthContext';

interface AttendanceRecord {
  date: string;
  checkIn: string;
  checkOut: string | null;
  duration: number;
  status: 'checked-in' | 'checked-out' | 'pending';
  location: string;
}

interface AttendanceScreenProps {
  navigation: any;
}

const AttendanceScreen: React.FC<AttendanceScreenProps> = ({ navigation }) => {
  const { user } = useAuth();
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
    accuracy: number;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [checkedIn, setCheckedIn] = useState(false);
  const [currentSession, setCurrentSession] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [history, setHistory] = useState<AttendanceRecord[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    getCurrentLocation();
    loadAttendanceStats();
    loadAttendanceHistory();
  }, []);

  const getCurrentLocation = async () => {
    try {
      // In real app, use react-native-geolocation or expo-location
      // For now, using mock location
      setLocation({
        latitude: 28.5355,
        longitude: 77.391,
        accuracy: 5,
      });
    } catch (error) {
      Alert.alert('Location Error', 'Could not get your location');
    }
  };

  const loadAttendanceStats = async () => {
    try {
      const response = await apiClient.getAttendanceStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const loadAttendanceHistory = async () => {
    try {
      const response = await apiClient.getAttendanceHistory(1, 30);
      if (response.success) {
        setHistory(response.data.records || []);
      }
    } catch (error) {
      console.error('Failed to load history:', error);
    }
  };

  const handleCheckIn = async () => {
    if (!location) {
      Alert.alert('Location Required', 'Please enable location services');
      return;
    }

    setLoading(true);
    try {
      const response = await apiClient.checkIn(
        location.latitude,
        location.longitude,
        location.accuracy,
      );

      if (response.success) {
        setCheckedIn(true);
        setCurrentSession(response.data);
        Alert.alert('Success', 'Checked in successfully!');
        loadAttendanceStats();
      } else {
        Alert.alert('Error', response.message || 'Check-in failed');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Check-in failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckOut = async () => {
    if (!location) {
      Alert.alert('Location Required', 'Please enable location services');
      return;
    }

    setLoading(true);
    try {
      const response = await apiClient.checkOut(
        location.latitude,
        location.longitude,
        location.accuracy,
      );

      if (response.success) {
        setCheckedIn(false);
        Alert.alert('Success', 'Checked out successfully!');
        loadAttendanceStats();
        loadAttendanceHistory();
      } else {
        Alert.alert('Error', response.message || 'Check-out failed');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Check-out failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#FF6B6B', '#FF8E53']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="chevron-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.headerTitle}>
            <Icon name="map-marker" size={20} color="#FFFFFF" />
            <Text style={styles.headerText}>Attendance</Text>
          </View>
          <TouchableOpacity onPress={getCurrentLocation}>
            <Icon name="refresh" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Map Placeholder */}
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <Icon name="map" size={60} color="#FF6B6B" />
            <Text style={styles.mapText}>
              {location
                ? `Lat: ${location.latitude.toFixed(
                    4,
                  )}, Long: ${location.longitude.toFixed(4)}`
                : 'Getting location...'}
            </Text>
            <Text style={styles.accuracyText}>
              Accuracy: {location?.accuracy.toFixed(0)}m
            </Text>
          </View>
        </View>

        {/* Check-In/Out Status Card */}
        <LinearGradient
          colors={checkedIn ? ['#51CF66', '#37B24D'] : ['#FFD93D', '#FFC107']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statusCard}
        >
          <View style={styles.statusContent}>
            <Icon
              name={checkedIn ? 'check-circle' : 'clock-outline'}
              size={40}
              color="#FFFFFF"
            />
            <Text style={styles.statusTitle}>
              {checkedIn ? 'Checked In' : 'Not Checked In'}
            </Text>
            {currentSession && (
              <Text style={styles.statusTime}>
                {new Date(currentSession.checkInTime).toLocaleTimeString()}
              </Text>
            )}
          </View>
        </LinearGradient>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          {!checkedIn ? (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleCheckIn}
              disabled={loading}
            >
              <LinearGradient
                colors={['#FF6B6B', '#FF8E53']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.buttonGradient}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <>
                    <Icon name="login" size={24} color="#FFFFFF" />
                    <Text style={styles.buttonText}>Check In</Text>
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleCheckOut}
              disabled={loading}
            >
              <LinearGradient
                colors={['#51CF66', '#37B24D']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.buttonGradient}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <>
                    <Icon name="logout" size={24} color="#FFFFFF" />
                    <Text style={styles.buttonText}>Check Out</Text>
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>

        {/* Stats Grid */}
        {stats && (
          <View style={styles.statsGrid}>
            <View style={styles.statsCard}>
              <Icon name="clock" size={24} color="#FF6B6B" />
              <Text style={styles.statsLabel}>Total Hours</Text>
              <Text style={styles.statsValue}>
                {Math.floor(stats.totalHours || 0)}h
              </Text>
            </View>
            <View style={styles.statsCard}>
              <Icon name="percent" size={24} color="#51CF66" />
              <Text style={styles.statsLabel}>Attendance</Text>
              <Text style={styles.statsValue}>
                {stats.attendancePercentage || 0}%
              </Text>
            </View>
            <View style={styles.statsCard}>
              <Icon name="fire" size={24} color="#FFD93D" />
              <Text style={styles.statsLabel}>Streak</Text>
              <Text style={styles.statsValue}>{stats.streak || 0} days</Text>
            </View>
            <View style={styles.statsCard}>
              <Icon name="star" size={24} color="#667EEA" />
              <Text style={styles.statsLabel}>Points</Text>
              <Text style={styles.statsValue}>{stats.points || 0}</Text>
            </View>
          </View>
        )}

        {/* History Toggle */}
        <TouchableOpacity
          style={styles.historyToggle}
          onPress={() => setShowHistory(!showHistory)}
        >
          <View style={styles.historyToggleContent}>
            <Icon name="history" size={20} color="#667EEA" />
            <Text style={styles.historyToggleText}>Attendance History</Text>
          </View>
          <Icon
            name={showHistory ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#667EEA"
          />
        </TouchableOpacity>

        {/* History List */}
        {showHistory && (
          <View style={styles.historyContainer}>
            {history.length === 0 ? (
              <Text style={styles.emptyText}>No attendance records yet</Text>
            ) : (
              history.map((record, index) => (
                <View key={index} style={styles.historyItem}>
                  <View style={styles.historyItemLeft}>
                    <Icon name="calendar" size={16} color="#667EEA" />
                    <View>
                      <Text style={styles.historyDate}>
                        {new Date(record.date).toLocaleDateString()}
                      </Text>
                      <Text style={styles.historyTime}>
                        {record.checkIn} - {record.checkOut || 'In Progress'}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={[
                      styles.historyStatus,
                      record.status === 'checked-out' && styles.statusCompleted,
                    ]}
                  >
                    <Text style={styles.historyDuration}>
                      {Math.round(record.duration / 60)}m
                    </Text>
                  </View>
                </View>
              ))
            )}
          </View>
        )}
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
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  mapContainer: {
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  mapPlaceholder: {
    height: 200,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    gap: 8,
  },
  mapText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
  },
  accuracyText: {
    fontSize: 12,
    color: '#718096',
  },
  statusCard: {
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusContent: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  statusTime: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  buttonContainer: {
    marginBottom: 20,
  },
  actionButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 12,
  },
  statsCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  statsLabel: {
    fontSize: 12,
    color: '#718096',
  },
  statsValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D3748',
  },
  historyToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  historyToggleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  historyToggleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
  },
  historyContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  historyItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  historyDate: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
  },
  historyTime: {
    fontSize: 12,
    color: '#718096',
    marginTop: 2,
  },
  historyStatus: {
    backgroundColor: '#FFD93D',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusCompleted: {
    backgroundColor: '#51CF66',
  },
  historyDuration: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  emptyText: {
    textAlign: 'center',
    paddingVertical: 16,
    color: '#718096',
  },
});

export default AttendanceScreen;
