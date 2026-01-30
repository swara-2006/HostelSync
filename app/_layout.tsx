import { Stack } from 'expo-router';
import React from 'react';

const RootLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(student)" />
      <Stack.Screen name="(management)" />
    </Stack>
  );
};

export default RootLayout;
