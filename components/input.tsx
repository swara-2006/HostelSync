import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DefaultTheme } from '../constants/theme';

interface InputProps {
  placeholder: string;
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric';
}

export default function Input({
  placeholder,
  icon,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
}: InputProps) {
  const { colors, sizes } = DefaultTheme;
  const [focused, setFocused] = useState(false);

  return (
    <View
      style={[
        styles.container,
        focused && styles.containerFocused,
      ]}
    >
      <Ionicons
        name={icon}
        size={sizes.iconMedium}
        color={focused ? colors.primary : colors.placeholder}
        style={styles.icon}
      />

      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        style={[styles.input, { color: colors.text }]}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',

    height: 54,
    paddingHorizontal: 18,
    marginBottom: 18,

    backgroundColor: '#fff',
    borderRadius: 28,

    // iOS shadow (soft + spread)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,

    // Android shadow
    elevation: 6,
  },

  containerFocused: {
    shadowColor: DefaultTheme.colors.primary,
    shadowOpacity: 0.18,
    elevation: 10,
  },

  icon: {
    marginRight: 12,
  },

  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: DefaultTheme.fonts.regular,
  },
});
