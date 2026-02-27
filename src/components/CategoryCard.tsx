import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Category } from '../types';

interface CategoryCardProps extends TouchableOpacityProps {
  category: Category;
  onPress: () => void;
  itemCount?: number;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  onPress,
  itemCount = 0,
  ...props
}) => {
  const colors = [category.color, `${category.color}99`];

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      {...props}
      style={styles.container}
    >
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.iconContainer}>
          <Icon name={category.icon} size={30} color="#FFFFFF" />
        </View>

        <Text style={styles.categoryName}>{category.name}</Text>

        <View style={styles.count}>
          <Text style={styles.countText}>{itemCount} PDFs</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: (Dimensions.get('window').width - 48) / 2,
    marginBottom: 16,
    // backgroundColor: 'red',
  },
  gradient: {
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 160,
    // elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  iconContainer: {
    marginBottom: 12,
    width: 50,
    height: 50,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  count: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  countText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default CategoryCard;
