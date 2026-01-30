import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

  const pushToStudent = () => {
    // navigate into the student folder (student dashboard)
    router.push('/(student)/dashboard');
   
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>index</Text>
      <Button title="Go to Student" onPress={pushToStudent} />
      <Button title="Go to Admin" onPress={() => router.push('/(management)/adminDashboard')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { marginBottom: 12, fontSize: 18 },
});
