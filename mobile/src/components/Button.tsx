// src/components/Button.tsx

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, ActivityIndicator } from 'react-native';
import { colors, spacing, typography, borderRadius, shadows } from '../utils/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style
}) => {
  const isPrimary = variant === 'primary';
  const backgroundColor = isPrimary ? colors.primary : colors.border;
  const textColor = isPrimary ? colors.background : colors.text;

  const sizeStyles = {
    small: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md },
    medium: { paddingVertical: spacing.md, paddingHorizontal: spacing.lg },
    large: { paddingVertical: spacing.lg, paddingHorizontal: spacing.xl }
  };

  const fontSizes = {
    small: 12,
    medium: 14,
    large: 16
  };

  const styles = StyleSheet.create({
    button: {
      ...sizeStyles[size],
      backgroundColor: disabled ? colors.border : backgroundColor,
      borderRadius: borderRadius.lg,
      alignItems: 'center',
      justifyContent: 'center',
      ...shadows.md
    },
    text: {
      color: disabled ? colors.textLight : textColor,
      fontSize: fontSizes[size],
      fontWeight: '600',
      fontFamily: 'Poppins'
    }
  });

  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};
