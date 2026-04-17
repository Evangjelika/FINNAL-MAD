// src/components/InputField.tsx

import React from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  ViewStyle,
  KeyboardTypeOptions
} from 'react-native';
import { colors, spacing, typography, borderRadius } from '../utils/theme';

interface InputFieldProps {
  label?: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
  multiline?: boolean;
  editable?: boolean;
  error?: string;
  style?: ViewStyle;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  secureTextEntry = false,
  multiline = false,
  editable = true,
  error,
  style
}) => {
  const styles = StyleSheet.create({
    container: {
      marginBottom: spacing.md
    },
    label: {
      ...typography.subtitle,
      color: colors.text,
      marginBottom: spacing.xs,
      fontFamily: 'Poppins'
    },
    inputContainer: {
      borderWidth: 1,
      borderColor: error ? colors.danger : colors.border,
      borderRadius: borderRadius.lg,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      backgroundColor: editable ? colors.background : colors.surface,
      justifyContent: 'center'
    },
    input: {
      ...typography.body,
      color: colors.text,
      fontFamily: 'Inter'
    },
    error: {
      ...typography.caption,
      color: colors.danger,
      marginTop: spacing.xs,
      fontFamily: 'Inter'
    }
  });

  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={colors.textLight}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          multiline={multiline}
          editable={editable}
          maxLength={multiline ? 500 : 100}
        />
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};
