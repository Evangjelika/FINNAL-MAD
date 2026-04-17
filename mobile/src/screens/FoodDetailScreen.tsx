// src/screens/FoodDetailScreen.tsx

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
  ImageStyle
} from 'react-native';
import { Button, StatusBadge } from '../components';
import { colors, spacing, typography, borderRadius, shadows } from '../utils/theme';
import manaoLocations from '../../data/manado-locations.json';

interface FoodDetailScreenProps {
  navigation: any;
  route: any;
}

const { width } = Dimensions.get('window');

export const FoodDetailScreen: React.FC<FoodDetailScreenProps> = ({
  navigation,
  route
}) => {
  const { foodId } = route.params;
  const [food, setFood] = useState<any>(null);
  const [isClaiming, setIsClaiming] = useState(false);

  useEffect(() => {
    // Find food by ID
    const allPlaces = [...manaoLocations.restaurants, ...manaoLocations.supermarkets];
    const foundFood = allPlaces.find((f) => f.id === foodId);
    setFood(foundFood);
  }, [foodId]);

  const handleClaim = async () => {
    setIsClaiming(true);
    // Simulate claim process
    await new Promise((resolve) => setTimeout(resolve, 800));
    navigation.navigate('QRCode', { foodId, foodName: food?.name });
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background
    },
    imageContainer: {
      width: width,
      height: 300,
      backgroundColor: colors.surface
    },
    image: {
      width: '100%',
      height: '100%'
    } as ImageStyle,
    content: {
      flex: 1,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg
    },
    header: {
      marginBottom: spacing.lg
    },
    name: {
      fontSize: 24,
      fontWeight: '700',
      color: colors.text,
      marginBottom: spacing.xs,
      fontFamily: 'Poppins'
    },
    category: {
      ...typography.subtitle,
      color: colors.textLight,
      marginBottom: spacing.md
    },
    badgesContainer: {
      flexDirection: 'row',
      gap: spacing.md,
      marginBottom: spacing.lg,
      flexWrap: 'wrap'
    },
    badge: {
      backgroundColor: colors.accent,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: borderRadius.md
    },
    badgeText: {
      fontWeight: '600',
      fontSize: 12,
      color: colors.text,
      fontFamily: 'Poppins'
    },
    section: {
      marginBottom: spacing.lg
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
      marginBottom: spacing.md,
      fontFamily: 'Poppins'
    },
    sectionContent: {
      ...typography.body,
      color: colors.text,
      lineHeight: 24,
      fontFamily: 'Inter'
    },
    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.border
    },
    label: {
      ...typography.subtitle,
      color: colors.textLight,
      fontFamily: 'Inter'
    },
    value: {
      ...typography.subtitle,
      color: colors.primary,
      fontWeight: '600',
      fontFamily: 'Poppins'
    },
    actionContainer: {
      gap: spacing.md,
      marginTop: spacing.xl
    }
  });

  if (!food) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={styles.sectionTitle}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: food.imageUrl }} style={styles.image} />
        </View>

        {/* Details */}
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.name}>{food.name}</Text>
            <Text style={styles.category}>{food.category}</Text>
          </View>

          {/* Badges */}
          <View style={styles.badgesContainer}>
            {food.freeFood ? (
              <View style={[styles.badge, { backgroundColor: colors.danger }]}>
                <Text style={[styles.badgeText, { color: colors.background }]}>
                  🎉 Free Food Available
                </Text>
              </View>
            ) : (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{food.discount}% Discount</Text>
              </View>
            )}
            <View style={[styles.badge, { backgroundColor: colors.primary + '20' }]}>
              <Text style={[styles.badgeText, { color: colors.primary }]}>Limited Offer</Text>
            </View>
          </View>

          {/* Location & Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Information</Text>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Location</Text>
              <Text style={styles.value}>{food.address}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Phone</Text>
              <Text style={styles.value}>{food.phone}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Type</Text>
              <Text style={styles.value}>{food.category}</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.sectionContent}>{food.description}</Text>
          </View>

          {/* Actions */}
          <View style={styles.actionContainer}>
            <Button
              title={isClaiming ? 'Processing...' : 'Claim This Food'}
              onPress={handleClaim}
              loading={isClaiming}
              disabled={isClaiming}
            />
            <Button
              title="Back"
              onPress={() => navigation.goBack()}
              variant="secondary"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
