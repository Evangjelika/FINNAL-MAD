// src/screens/QRCodeScreen.tsx

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { Button } from '../components';
import { colors, spacing, typography, borderRadius, shadows } from '../utils/theme';

interface QRCodeScreenProps {
  navigation: any;
  route: any;
}

export const QRCodeScreen: React.FC<QRCodeScreenProps> = ({ navigation, route }) => {
  const { foodId, foodName } = route.params;
  const [qrValue, setQrValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Generate QR code value
    const qrCode = `ZEROBITE_CLAIM_${foodId}_${Date.now()}`;
    setQrValue(qrCode);
    setIsLoading(false);
  }, [foodId]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background
    },
    content: {
      flex: 1,
      padding: spacing.lg,
      justifyContent: 'center',
      alignItems: 'center'
    },
    card: {
      width: '100%',
      paddingVertical: spacing.xl,
      paddingHorizontal: spacing.lg,
      borderRadius: borderRadius.xl,
      backgroundColor: colors.background,
      alignItems: 'center',
      ...shadows.lg
    },
    icon: {
      fontSize: 48,
      marginBottom: spacing.lg
    },
    title: {
      fontSize: 24,
      fontWeight: '700',
      color: colors.text,
      textAlign: 'center',
      marginBottom: spacing.sm,
      fontFamily: 'Poppins'
    },
    subtitle: {
      ...typography.subtitle,
      color: colors.textLight,
      textAlign: 'center',
      marginBottom: spacing.xl
    },
    qrContainer: {
      padding: spacing.lg,
      backgroundColor: colors.background,
      borderRadius: borderRadius.lg,
      marginBottom: spacing.xl,
      ...shadows.md
    },
    foodName: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.text,
      textAlign: 'center',
      marginBottom: spacing.md,
      fontFamily: 'Poppins'
    },
    instructions: {
      ...typography.body,
      color: colors.text,
      textAlign: 'center',
      lineHeight: 24,
      marginBottom: spacing.lg,
      fontFamily: 'Inter'
    },
    steps: {
      marginBottom: spacing.lg,
      width: '100%'
    },
    step: {
      flexDirection: 'row',
      marginBottom: spacing.md,
      alignItems: 'center'
    },
    stepNumber: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: spacing.md
    },
    stepNumberText: {
      color: colors.background,
      fontWeight: '700',
      fontSize: 14,
      fontFamily: 'Poppins'
    },
    stepText: {
      flex: 1,
      ...typography.body,
      color: colors.text,
      fontFamily: 'Inter'
    },
    footer: {
      marginTop: spacing.xl,
      gap: spacing.md,
      width: '100%'
    }
  });

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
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
        <View style={styles.card}>
          <Text style={styles.icon}>✅</Text>
          <Text style={styles.title}>Food Claim Confirmed</Text>
          <Text style={styles.subtitle}>Show this QR code to verify your claim</Text>

          {/* QR Code */}
          <View style={styles.qrContainer}>
            <Text style={styles.foodName}>{foodName}</Text>
            <View style={{ alignItems: 'center', marginBottom: spacing.lg }}>
              <QRCode
                value={qrValue}
                size={200}
                backgroundColor={colors.background}
                color={colors.text}
              />
            </View>
            <Text
              style={[
                styles.subtitle,
                { fontSize: 12, marginBottom: 0, color: colors.textLight }
              ]}
            >
              {qrValue}
            </Text>
          </View>

          {/* Instructions */}
          <Text style={styles.instructions}>
            Follow these steps to claim your food assistance:
          </Text>

          <View style={styles.steps}>
            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <Text style={styles.stepText}>Go to the restaurant or supermarket</Text>
            </View>

            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <Text style={styles.stepText}>Show this QR code to staff</Text>
            </View>

            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <Text style={styles.stepText}>Receive your food or discount</Text>
            </View>

            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>4</Text>
              </View>
              <Text style={styles.stepText}>Staff will scan to confirm</Text>
            </View>
          </View>

          {/* Footer Actions */}
          <View style={styles.footer}>
            <Button
              title="Back to Home"
              onPress={() => navigation.navigate('AppTabs')}
            />
            <Button
              title="Find More Food"
              onPress={() => navigation.navigate('NearbyMap')}
              variant="secondary"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
