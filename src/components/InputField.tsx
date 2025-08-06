import React from 'react';
import {View, Text, TextInput, StyleSheet} from 'react-native';
import {colors} from '../styles/colors';
import {typography} from '../styles/typography';

interface InputFieldProps {
  label: string;
  value?: string;
  placeholder?: string;
  multiline?: boolean;
  numberOfLines?: number;
  onChangeText?: (text: string) => void;
  style?: any;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  placeholder,
  multiline = false,
  numberOfLines = 1,
  onChangeText,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputContainer, multiline && styles.multilineContainer]}>
        <TextInput
          style={[styles.input, multiline && styles.multilineInput]}
          value={value}
          placeholder={placeholder}
          placeholderTextColor={colors.textTertiary}
          onChangeText={onChangeText}
          multiline={multiline}
          numberOfLines={numberOfLines}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  label: {
    ...typography.body2,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  inputContainer: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  multilineContainer: {
    minHeight: 125,
    alignItems: 'flex-start',
  },
  input: {
    ...typography.body1,
    color: colors.textPrimary,
    fontSize: 18,
    lineHeight: 18,
    padding: 0,
  },
  multilineInput: {
    textAlignVertical: 'top',
    lineHeight: 26,
  },
});

export default InputField;
