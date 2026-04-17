// src/screens/InputDataScreen.tsx

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Modal,
  FlatList
} from 'react-native';
import { Button, InputField } from '../components';
import { useAuth } from '../context/AuthContext';
import { colors, spacing, typography, borderRadius } from '../utils/theme';

interface InputDataScreenProps {
  navigation: any;
}

const EMPLOYMENT_OPTIONS = ['employed', 'unemployed', 'part-time', 'self-employed'];

export const InputDataScreen: React.FC<InputDataScreenProps> = ({ navigation }) => {
  const [formData, setFormData] = useState({
    income: '',
    dependents: '',
    employmentStatus: 'unemployed'
  });

  const [showEmploymentPicker, setShowEmploymentPicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { user, updateUser } = useAuth();

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.income) {
      newErrors.income = 'Income is required';
    } else if (isNaN(Number(formData.income))) {
      newErrors.income = 'Please enter a valid number';
    }

    if (!formData.dependents && formData.dependents !== '0') {
      newErrors.dependents = 'Number of dependents is required';
    } else if (isNaN(Number(formData.dependents))) {
      newErrors.dependents = 'Please enter a valid number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      await updateUser({
        income: Number(formData.income),
        dependents: Number(formData.dependents),
        employmentStatus: formData.employmentStatus as any
      });

      navigation.navigate('EligibilityResult');
    } catch (error) {
      setErrors({ income: 'Failed to update information' });
    } finally {
      setIsLoading(false);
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
    header: {
      marginBottom: spacing.xl
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: colors.text,
      fontFamily: 'Poppins',
      marginBottom: spacing.sm
    },
    subtitle: {
      ...typography.subtitle,
      color: colors.textLight,
      marginBottom: spacing.lg
    },
    form: {
      marginBottom: spacing.xl
    },
    pickerButton: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: borderRadius.lg,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      backgroundColor: colors.background,
      marginBottom: spacing.md
    },
    pickerButtonText: {
      ...typography.body,
      color: colors.text,
      fontFamily: 'Inter'
    },
    pickerLabel: {
      ...typography.subtitle,
      color: colors.text,
      marginBottom: spacing.xs,
      fontFamily: 'Poppins'
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'flex-end'
    },
    modalContent: {
      backgroundColor: colors.background,
      borderTopLeftRadius: borderRadius.xl,
      borderTopRightRadius: borderRadius.xl,
      paddingBottom: spacing.xl
    },
    modalHeader: {
      padding: spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.text,
      fontFamily: 'Poppins'
    },
    pickerItem: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.border
    },
    pickerItemText: {
      ...typography.body,
      color: colors.text,
      fontFamily: 'Inter'
    }
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Tell Us About You</Text>
          <Text style={styles.subtitle}>
            We'll use this information to check your eligibility for food assistance
          </Text>
        </View>

        <View style={styles.form}>
          <InputField
            label="Monthly Income (IDR)"
            placeholder="e.g., 2,500,000"
            value={formData.income}
            onChangeText={(income) => setFormData({ ...formData, income })}
            keyboardType="decimal-pad"
            error={errors.income}
          />

          <InputField
            label="Number of Dependents"
            placeholder="e.g., 2"
            value={formData.dependents}
            onChangeText={(dependents) => setFormData({ ...formData, dependents })}
            keyboardType="decimal-pad"
            error={errors.dependents}
          />

          <View>
            <Text style={styles.pickerLabel}>Employment Status</Text>
            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => setShowEmploymentPicker(true)}
            >
              <Text style={styles.pickerButtonText}>
                {formData.employmentStatus.charAt(0).toUpperCase() +
                  formData.employmentStatus.slice(1)}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Button
          title={isLoading ? 'Checking eligibility...' : 'Check Eligibility'}
          onPress={handleNext}
          loading={isLoading}
          disabled={isLoading}
        />
      </ScrollView>

      <Modal
        visible={showEmploymentPicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowEmploymentPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Employment Status</Text>
              <TouchableOpacity onPress={() => setShowEmploymentPicker(false)}>
                <Text style={{ color: colors.primary, fontWeight: '600' }}>Done</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={EMPLOYMENT_OPTIONS}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.pickerItem}
                  onPress={() => {
                    setFormData({ ...formData, employmentStatus: item as any });
                    setShowEmploymentPicker(false);
                  }}
                >
                  <Text style={styles.pickerItemText}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </Text>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item}
              scrollEnabled={false}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};
