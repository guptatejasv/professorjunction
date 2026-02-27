import React, { useState } from 'react';
import {
  TextInput,
  View,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface ModernTextInputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  icon?: string;
  secureTextEntry?: boolean;
  style?: ViewStyle;
  inputStyle?: TextStyle;
  onClear?: () => void;
}

const ModernTextInput: React.FC<ModernTextInputProps> = ({
  placeholder,
  value,
  onChangeText,
  icon,
  secureTextEntry = false,
  style,
  inputStyle,
  onClear,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View
      style={[styles.container, isFocused && styles.containerFocused, style]}
    >
      {icon && (
        <Icon
          name={icon}
          size={20}
          color={isFocused ? '#6C5CE7' : '#B8B8B8'}
          style={styles.icon}
        />
      )}
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#B8B8B8"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        style={[styles.input, inputStyle]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      {value && onClear && (
        <Icon
          name="close-circle"
          size={20}
          color="#B8B8B8"
          style={styles.clearIcon}
          onPress={onClear}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  containerFocused: {
    borderColor: '#6C5CE7',
    backgroundColor: '#FAFAFA',
  },
  icon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#2C2C2C',
    fontWeight: '500',
  },
  clearIcon: {
    marginLeft: 8,
  },
});

export default ModernTextInput;
