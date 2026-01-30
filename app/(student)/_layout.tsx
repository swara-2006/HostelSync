import { Stack } from 'expo-router';

export default function StudentLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="Announcements/index" />
      <Stack.Screen name="lost-found/index" />
      <Stack.Screen name="profile/index" />
    </Stack>
  );
}
