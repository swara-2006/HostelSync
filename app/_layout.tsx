import { Stack } from 'expo-router';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LogBox } from 'react-native';

// Ignore SafeAreaView deprecation warning
LogBox.ignoreLogs(['SafeAreaView has been deprecated', '[Reanimated] Reduced motion setting is enabled']);

const RootLayout = () => {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(student)" />
        <Stack.Screen name="(management)" />
      </Stack>
    </SafeAreaProvider>
  );
};

export default RootLayout;
