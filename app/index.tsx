import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Animated, {
  FadeIn,
  FadeOut,
  ZoomIn,
} from 'react-native-reanimated';

/* Dark Blue from your palette */
const DARK_BLUE = '#01010d';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      router.replace('/(auth)/signup');
    }, 1800);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor={DARK_BLUE} />

      {/* Logo Animation */}
      <Animated.Image
        source={require('../assets/images/splashscreen.png')}
        entering={ZoomIn.duration(900)}
        exiting={FadeOut.duration(400)}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Subtle fade overlay (premium feel) */}
      <Animated.View
        entering={FadeIn.delay(300).duration(1200)}
        style={styles.overlay}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DARK_BLUE,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    height: '24%',
    aspectRatio: 1,
    zIndex: 2,
  },

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
});
