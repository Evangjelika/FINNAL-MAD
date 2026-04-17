// src/screens/HistoryScreen.tsx

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { colors, spacing, typography, borderRadius } from '../utils/theme';
import mockDatabase from '../../data/mock-database.json';

interface HistoryScreenProps {
  navigation: any;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({ navigation }) => {
  const { user } = useAuth();
  const [claims, setClaims] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      // Get user's claims from mock database
      const userClaims = mockDatabase.claims.filter((claim) => claim.userId === user.id);
      setClaims(userClaims);
    }
  }, [user]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background
    },
    header: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: colors.border
    },
    title: {
      fontSize: 24,
      fontWeight: '700',
      color: colors.text,
      fontFamily: 'Poppins'
    },
    content: {
      flex: 1,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md
    },
    emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
    },
    emptyText: {
      ...typography.body,
      color: colors.textLight,
      textAlign: 'center'
    },
    claimCard: {
      backgroundColor: colors.surface,
      borderRadius: borderRadius.lg,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.md,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    claimInfo: {
      flex: 1
    },
    claimName: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
      marginBottom: spacing.xs,
      fontFamily: 'Poppins'
    },
    claimDate: {
      ...typography.caption,
      color: colors.textLight,
      fontFamily: 'Inter'
    },
    claimStatus: {
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.sm,
      borderRadius: borderRadius.md,
      backgroundColor: colors.primary + '20'
    },
    claimStatusText: {
      fontSize: 11,
      fontWeight: '600',
      color: colors.primary,
      fontFamily: 'Poppins'
    },
    stats: {
      flexDirection: 'row',
      gap: spacing.md,
      marginBottom: spacing.xl
    },
    statBlock: {
      flex: 1,
      backgroundColor: colors.surface,
      paddingVertical: spacing.lg,
      paddingHorizontal: spacing.md,
      borderRadius: borderRadius.lg,
      alignItems: 'center'
    },
    statNumber: {
      fontSize: 24,
      fontWeight: '700',
      color: colors.primary,
      fontFamily: 'Poppins'
    },
    statLabel: {
      fontSize: 12,
      color: colors.textLight,
      marginTop: spacing.xs,
      fontFamily: 'Inter'
    }
  });

  const totalClaims = claims.length;
  const completedClaims = claims.filter((c) => c.status === 'completed').length;
  const pendingClaims = claims.filter((c) => c.status === 'pending').length;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your History</Text>
      </View>

      <View style={styles.content}>
        {/* Stats */}
        <View style={styles.stats}>
          <View style={styles.statBlock}>
            <Text style={styles.statNumber}>{totalClaims}</Text>
            <Text style={styles.statLabel}>Total Claims</Text>
          </View>
          <View style={styles.statBlock}>
            <Text style={styles.statNumber}>{completedClaims}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          <View style={styles.statBlock}>
            <Text style={styles.statNumber}>{pendingClaims}</Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
        </View>

        {/* Claims List */}
        {claims.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No claims yet</Text>
            <Text style={[styles.emptyText, { marginTop: spacing.md }]}>
              Find food and make your first claim!
            </Text>
          </View>
        ) : (
          <FlatList
            data={claims}
            renderItem={({ item }) => (
              <View style={styles.claimCard}>
                <View style={styles.claimInfo}>
                  <Text style={styles.claimName}>{item.foodName}</Text>
                  <Text style={styles.claimDate}>{formatDate(item.claimDate)}</Text>
                </View>
                <View style={styles.claimStatus}>
                  <Text style={styles.claimStatusText}>
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                  </Text>
                </View>
              </View>
            )}
            keyExtractor={(item) => item.id}
            scrollEnabled={true}
          />
        )}
      </View>
    </SafeAreaView>
  );
};
