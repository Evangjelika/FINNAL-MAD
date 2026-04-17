// src/screens/EligibilityResultScreen.tsx

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button, StatusBadge } from '../components';
import { useAuth } from '../context/AuthContext';
import { calculateEligibility, EligibilityResult } from '../utils/eligibilitySystem';
import { colors, spacing, typography, borderRadius, shadows } from '../utils/theme';

interface EligibilityResultScreenProps {
  navigation: any;
}

export const EligibilityResultScreen: React.FC<EligibilityResultScreenProps> = ({
  navigation
}) => {
  const { user, updateUser } = useAuth();
  const [eligibilityResult, setEligibilityResult] = useState<EligibilityResult | null>(null);

  useEffect(() => {
    if (user) {
      const result = calculateEligibility({
        income: user.income,
        dependents: user.dependents,
        employmentStatus: user.employmentStatus,
        location: user.location,
        claimHistory: 0
      });
      setEligibilityResult(result);
    }
  }, [user]);

  const getStatusGradient = (status: string) => {
    switch (status) {
      case 'Eligible':
        return [colors.success + '20', colors.success + '05'];
      case 'Limited Access':
        return [colors.warning + '20', colors.warning + '05'];
      default:
        return [colors.danger + '20', colors.danger + '05'];
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Eligible':
        return colors.success;
      case 'Limited Access':
        return colors.warning;
      default:
        return colors.danger;
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background
    },
    content: {
      flex: 1,
      padding: spacing.lg
    },
    resultCard: {
      borderRadius: borderRadius.xl,
      paddingVertical: spacing.xl,
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.xl,
      ...shadows.lg
    },
    statusIcon: {
      fontSize: 56,
      marginBottom: spacing.md,
      textAlign: 'center'
    },
    statusText: {
      fontSize: 28,
      fontWeight: '700',
      color: colors.text,
      textAlign: 'center',
      marginBottom: spacing.sm,
      fontFamily: 'Poppins'
    },
    explanation: {
      ...typography.body,
      color: colors.text,
      textAlign: 'center',
      lineHeight: 24,
      fontFamily: 'Inter'
    },
    detailsSection: {
      marginBottom: spacing.xl
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
      marginBottom: spacing.md,
      fontFamily: 'Poppins'
    },
    detailItem: {
      backgroundColor: colors.surface,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.md,
      borderRadius: borderRadius.lg,
      marginBottom: spacing.sm,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    detailLabel: {
      ...typography.subtitle,
      color: colors.textLight,
      fontFamily: 'Inter'
    },
    detailValue: {
      ...typography.subtitle,
      color: colors.text,
      fontWeight: '600',
      fontFamily: 'Poppins'
    },
    scoreBar: {
      height: 8,
      backgroundColor: colors.border,
      borderRadius: borderRadius.md,
      overflow: 'hidden',
      marginTop: spacing.sm
    },
    scoreFill: {
      height: '100%',
      borderRadius: borderRadius.md
    },
    footer: {
      gap: spacing.md
    }
  });

  if (!eligibilityResult) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.statusText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const statusGradient = getStatusGradient(eligibilityResult.status);
  const statusColor = getStatusColor(eligibilityResult.status);
  const statusEmoji = {
    Eligible: '✅',
    'Limited Access': '⚠️',
    'Not Eligible': '❌'
  }[eligibilityResult.status];

  const completeOnboarding = async () => {
    await updateUser({ onboardingComplete: true });
    navigation.navigate('AppTabs');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={statusGradient} style={styles.resultCard}>
          <Text style={styles.statusIcon}>{statusEmoji}</Text>
          <Text style={styles.statusText}>{eligibilityResult.status}</Text>
          <Text style={styles.explanation}>{eligibilityResult.explanation}</Text>

          <View style={styles.scoreBar}>
            <View
              style={[
                styles.scoreFill,
                {
                  width: `${eligibilityResult.score}%`,
                  backgroundColor: statusColor
                }
              ]}
            />
          </View>
          <Text
            style={[
              styles.explanation,
              { marginTop: spacing.md, fontSize: 12, fontWeight: '500' }
            ]}
          >
            Eligibility Score: {eligibilityResult.score}/100
          </Text>
        </LinearGradient>

        {/* Rule-Based Analysis */}
        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>Rule-Based Assessment</Text>
          {eligibilityResult.rulesBased.passed.map((rule, i) => (
            <View key={`passed-${i}`} style={styles.detailItem}>
              <Text style={styles.detailLabel}>✓ {rule}</Text>
            </View>
          ))}
          {eligibilityResult.rulesBased.failed.map((rule, i) => (
            <View key={`failed-${i}`} style={styles.detailItem}>
              <Text style={[styles.detailLabel, { color: colors.danger }]}>✗ {rule}</Text>
            </View>
          ))}
        </View>

        {/* AI Factors */}
        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>Factors Considered</Text>
          {eligibilityResult.aiScoring.factors.map((factor, i) => (
            <View key={`factor-${i}`} style={styles.detailItem}>
              <Text style={styles.detailLabel}>• {factor}</Text>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          {eligibilityResult.status !== 'Not Eligible' && (
            <Button
              title="Find Free Food"
              onPress={completeOnboarding}
            />
          )}
          <Button
            title="Back to Home"
            onPress={completeOnboarding}
            variant="secondary"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
