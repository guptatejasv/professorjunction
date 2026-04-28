/**
 * Modern UI Components
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Modern Button Component
export const ModernButton = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  icon,
  variant = 'primary',
  style,
}: {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  icon?: string;
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning';
  style?: any;
}) => {
  const colors = {
    primary: ['#667EEA', '#764BA2'],
    secondary: ['#FF6B6B', '#FF8E53'],
    success: ['#51CF66', '#37B24D'],
    danger: ['#FF6B6B', '#DC2626'],
    warning: ['#FFD93D', '#FFC107'],
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading || disabled}
      style={style}
    >
      <LinearGradient
        colors={colors[variant]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.buttonGradient,
          (loading || disabled) && styles.buttonDisabled,
        ]}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <>
            {icon && <Icon name={icon} size={18} color="#FFFFFF" />}
            <Text style={styles.buttonText}>{title}</Text>
          </>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

// Card Component
export const Card = ({
  children,
  style,
  gradient = false,
  colors = ['#667EEA', '#764BA2'],
}: {
  children: React.ReactNode;
  style?: any;
  gradient?: boolean;
  colors?: string[];
}) => {
  if (gradient) {
    return (
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, style]}
      >
        {children}
      </LinearGradient>
    );
  }

  return <View style={[styles.card, style]}>{children}</View>;
};

// Stat Card Component
export const StatCard = ({
  icon,
  label,
  value,
  color = '#667EEA',
  style,
}: {
  icon: string;
  label: string;
  value: string | number;
  color?: string;
  style?: any;
}) => {
  return (
    <Card style={[styles.statCard, style]}>
      <View style={styles.statCardContent}>
        <View style={[styles.statIcon, { backgroundColor: color }]}>
          <Icon name={icon} size={24} color="#FFFFFF" />
        </View>
        <View style={styles.statInfo}>
          <Text style={styles.statLabel}>{label}</Text>
          <Text style={styles.statValue}>{value}</Text>
        </View>
      </View>
    </Card>
  );
};

// Badge Component
export const Badge = ({
  text,
  icon,
  variant = 'primary',
  style,
}: {
  text: string;
  icon?: string;
  variant?: 'primary' | 'success' | 'warning' | 'danger';
  style?: any;
}) => {
  const colors = {
    primary: '#667EEA',
    success: '#51CF66',
    warning: '#FFD93D',
    danger: '#FF6B6B',
  };

  return (
    <View style={[styles.badge, { backgroundColor: colors[variant] }, style]}>
      {icon && <Icon name={icon} size={12} color="#FFFFFF" />}
      <Text style={styles.badgeText}>{text}</Text>
    </View>
  );
};

// Progress Bar Component
export const ProgressBar = ({
  progress,
  color = '#667EEA',
  style,
}: {
  progress: number;
  color?: string;
  style?: any;
}) => {
  return (
    <View style={[styles.progressContainer, style]}>
      <View
        style={[
          styles.progressBar,
          { backgroundColor: color, width: `${progress}%` },
        ]}
      />
    </View>
  );
};

// Chip Component
export const Chip = ({
  text,
  onPress,
  selected = false,
  icon,
  variant = 'default',
  style,
}: {
  text: string;
  onPress?: () => void;
  selected?: boolean;
  icon?: string;
  variant?: 'default' | 'primary' | 'success';
  style?: any;
}) => {
  const colors = {
    default: '#F0F0F0',
    primary: '#667EEA',
    success: '#51CF66',
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.chip, selected && styles.chipSelected, style]}
    >
      {icon && (
        <Icon
          name={icon}
          size={14}
          color={selected ? '#FFFFFF' : colors[variant]}
        />
      )}
      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
        {text}
      </Text>
    </TouchableOpacity>
  );
};

// Empty State Component
export const EmptyState = ({
  icon,
  title,
  subtitle,
  action,
  actionText = 'Try Again',
}: {
  icon: string;
  title: string;
  subtitle: string;
  action?: () => void;
  actionText?: string;
}) => {
  return (
    <View style={styles.emptyState}>
      <Icon name={icon} size={80} color="#D0D0D0" />
      <Text style={styles.emptyStateTitle}>{title}</Text>
      <Text style={styles.emptyStateSubtitle}>{subtitle}</Text>
      {action && (
        <ModernButton
          title={actionText}
          onPress={action}
          style={{ marginTop: 16, alignSelf: 'center', width: 200 }}
        />
      )}
    </View>
  );
};

// Loading Spinner Component
export const LoadingSpinner = ({ color = '#667EEA' }: { color?: string }) => {
  return (
    <View style={styles.loadingSpinner}>
      <ActivityIndicator size="large" color={color} />
    </View>
  );
};

const styles = StyleSheet.create({
  buttonGradient: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statCard: {
    padding: 16,
  },
  statCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statInfo: {
    flex: 1,
  },
  statLabel: {
    fontSize: 12,
    color: '#718096',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D3748',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  progressContainer: {
    height: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: '#F0F0F0',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  chipSelected: {
    backgroundColor: '#667EEA',
    borderColor: '#667EEA',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#718096',
  },
  chipTextSelected: {
    color: '#FFFFFF',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3748',
    marginTop: 16,
  },
  emptyStateSubtitle: {
    fontSize: 14,
    color: '#718096',
    marginTop: 8,
    textAlign: 'center',
  },
  loadingSpinner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
