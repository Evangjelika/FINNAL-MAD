// src/components/FoodCard.tsx

import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ImageStyle
} from 'react-native';
import { colors, spacing, typography, borderRadius, shadows } from '../utils/theme';

interface FoodCardProps {
  id: string;
  name: string;
  category: string;
  discount: number;
  freeFood: boolean;
  distance: string;
  imageUrl: string;
  onPress: (id: string) => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({
  id,
  name,
  category,
  discount,
  freeFood,
  distance,
  imageUrl,
  onPress
}) => {
  const badgeText = freeFood ? 'Free Food' : `${discount}% OFF`;
  const badgeColor = freeFood ? colors.danger : colors.accent;

  const styles = StyleSheet.create({
    card: {
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
      marginBottom: spacing.md,
      backgroundColor: colors.background,
      ...shadows.md
    },
    imageContainer: {
      width: '100%',
      height: 180
    },
    image: {
      width: '100%',
      height: '100%'
    } as ImageStyle,
    overlay: {
      position: 'absolute',
      top: spacing.md,
      right: spacing.md
    },
    badge: {
      backgroundColor: badgeColor,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: borderRadius.md,
      ...shadows.sm
    },
    badgeText: {
      color: colors.text,
      fontWeight: '700',
      fontSize: 12,
      fontFamily: 'Poppins'
    },
    content: {
      padding: spacing.md
    },
    name: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
      fontFamily: 'Poppins',
      marginBottom: spacing.xs
    },
    category: {
      fontSize: 12,
      color: colors.textLight,
      fontFamily: 'Inter',
      marginBottom: spacing.sm
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    distance: {
      fontSize: 12,
      color: colors.secondary,
      fontFamily: 'Inter',
      fontWeight: '500'
    }
  });

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(id)} activeOpacity={0.7}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
        />
        <View style={styles.overlay}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badgeText}</Text>
          </View>
        </View>
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.category}>{category}</Text>
        <View style={styles.footer}>
          <Text style={styles.distance}>{distance}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
