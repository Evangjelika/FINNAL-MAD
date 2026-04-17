// src/screens/HomeScreen.tsx

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';
import { calculateEligibility } from '../utils/eligibilitySystem';
import { FoodCard, StatusBadge, Button } from '../components';
import { colors, spacing, typography, borderRadius, shadows } from '../utils/theme';
import manaoLocations from '../../data/manado-locations.json';

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { user, logout } = useAuth();
  const [eligibility, setEligibility] = useState<any>(null);
  const [foods, setFoods] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Calculate eligibility
    if (user) {
      const result = calculateEligibility({
        income: user.income,
        dependents: user.dependents,
        employmentStatus: user.employmentStatus,
        location: user.location,
        claimHistory: 0
      });
      setEligibility(result);

      // Get available foods based on location
      const allPlaces = [...manaoLocations.restaurants, ...manaoLocations.supermarkets];
      setFoods(allPlaces.slice(0, 4)); // Show first 4 for demo
    }
    setIsLoading(false);
  }, [user]);

  const handleLogout = async () => {
    await logout();
  };

  const openTab = (tabName: string) => {
    navigation.getParent?.()?.navigate(tabName);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background
    },
    content: {
      flexGrow: 1,
      padding: spacing.lg
    },
    header: {
      marginBottom: spacing.lg
    },
    greeting: {
      fontSize: 24,
      fontWeight: '700',
      color: colors.text,
      marginBottom: spacing.xs,
      fontFamily: 'Poppins'
    },
    subheading: {
      ...typography.subtitle,
      color: colors.textLight,
      marginBottom: spacing.md
    },
    statusCard: {
      borderRadius: borderRadius.xl,
      padding: spacing.lg,
      marginBottom: spacing.xl,
      ...shadows.md
    },
    eligibilitySection: {
      marginBottom: spacing.lg,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.text,
      marginBottom: spacing.md,
      fontFamily: 'Poppins'
    },
    quickActions: {
      flexDirection: 'row',
      gap: spacing.md,
      marginBottom: spacing.xl
    },
    actionButton: {
      flex: 1,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.md,
      backgroundColor: colors.surface,
      borderRadius: borderRadius.lg,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border
    },
    actionButtonText: {
      ...typography.subtitle,
      color: colors.primary,
      fontWeight: '600',
      fontFamily: 'Poppins'
    },
    nearbySection: {
      marginBottom: spacing.md
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.md
    },
    viewAll: {
      color: colors.primary,
      fontWeight: '600',
      fontFamily: 'Inter'
    },
    logoutButton: {
      marginTop: spacing.xl,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      backgroundColor: colors.danger + '10',
      borderRadius: borderRadius.lg,
      alignItems: 'center'
    },
    logoutText: {
      color: colors.danger,
      fontWeight: '600',
      fontFamily: 'Poppins'
    }
  });

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.greeting}>Hi, {user?.name}! 👋</Text>
          <Text style={styles.subheading}>Welcome to ZeroBite</Text>
        </View>

        {/* Eligibility Status Card */}
        <LinearGradient
          colors={[colors.primary + '10', colors.secondary + '05']}
          style={styles.statusCard}
        >
          <View style={styles.eligibilitySection}>
            <View>
              <Text style={[styles.sectionTitle, { marginBottom: spacing.xs }]}>
                Your Status
              </Text>
              <Text style={{ ...typography.body, color: colors.textLight }}>
                {eligibility?.explanation}
              </Text>
            </View>
            {eligibility && <StatusBadge status={eligibility.status} size="medium" />}
          </View>
        </LinearGradient>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('NearbyMap')}
          >
            <Text style={styles.actionButtonText}>📍 Find Food</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={() => openTab('ChatTab')}>
            <Text style={styles.actionButtonText}>💬 Ask AI</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => openTab('HistoryTab')}
          >
            <Text style={styles.actionButtonText}>📋 History</Text>
          </TouchableOpacity>
        </View>

        {/* Nearby Foods */}
        <View style={styles.nearbySection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Available Near You</Text>
            <TouchableOpacity onPress={() => navigation.navigate('NearbyMap')}>
              <Text style={styles.viewAll}>See All →</Text>
            </TouchableOpacity>
          </View>

          {foods.map((food) => (
            <FoodCard
              key={food.id}
              id={food.id}
              name={food.name}
              category={food.category}
              discount={food.discount}
              freeFood={food.freeFood}
              distance={`${Math.random() * 8 + 0.5}km`}
              imageUrl={food.imageUrl}
              onPress={(id) => navigation.navigate('FoodDetail', { foodId: id })}
            />
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};
