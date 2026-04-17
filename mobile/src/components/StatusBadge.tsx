// src/components/StatusBadge.tsx

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '../utils/theme';

interface StatusBadgeProps {
  status: 'Eligible' | 'Limited Access' | 'Not Eligible';
  size?: 'small' | 'medium' | 'large';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'medium' }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'Eligible':
        return colors.success;
      case 'Limited Access':
        return colors.warning;
      case 'Not Eligible':
        return colors.danger;
    }
  };

  const sizeStyles = {
    small: { paddingVertical: spacing.xs, paddingHorizontal: spacing.sm },
    medium: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md },
    large: { paddingVertical: spacing.md, paddingHorizontal: spacing.lg }
  };

  const fontSizes = {
    small: 10,
    medium: 12,
    large: 14
  };

  const statusColor = getStatusColor();

  const styles = StyleSheet.create({
    badge: {
      ...sizeStyles[size],
      backgroundColor: statusColor + '20',
      borderRadius: borderRadius.md,
      borderWidth: 1,
      borderColor: statusColor,
      alignItems: 'center',
      justifyContent: 'center'
    },
    text: {
      color: statusColor,
      fontSize: fontSizes[size],
      fontWeight: '600',
      fontFamily: 'Poppins'
    }
  });

  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{status}</Text>
    </View>
  );
};
