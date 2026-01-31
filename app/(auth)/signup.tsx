import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import Input from '../../components/input';
import Button from '../../components/button';
import { DefaultTheme } from '../../constants/theme';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';

export default function SignupScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);

  const router = useRouter();

  const handleSendOtp = () => {
    if (!email) return;
    setShowOtp(true);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Create your account</Text>
        <Text style={styles.headerSubtitle}>
          Join us and start your journey in just a few steps
        </Text>
        <View style={styles.headerAccent} />
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.title}>Getting Started</Text>
        <Text style={styles.subtitle}>
          Please enter your details to create a new account
        </Text>

        <Input
          placeholder="Email address"
          icon="mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        {!showOtp && (
          <TouchableOpacity onPress={handleSendOtp}>
            <Text style={styles.sendCode}>Send verification code</Text>
          </TouchableOpacity>
        )}

        {showOtp && (
          <Input
            placeholder="Verification code"
            icon="key"
            value={otp}
            onChangeText={setOtp}
            keyboardType="numeric"
          />
        )}

        <Input
          placeholder="Create password"
          icon="lock-closed"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <View style={styles.buttonSpacing}>
          <Button title="Create Account" onPress={() => {}} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
            <Text style={styles.loginText}> Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlue,
  },

  /* Header */
  header: {
    paddingTop: 90,
    paddingHorizontal: DefaultTheme.sizes.spacingLarge,
    paddingBottom: 36,
  },
  headerTitle: {
    color: '#fff',
    fontSize: DefaultTheme.sizes.fontXLarge,
    fontFamily: DefaultTheme.fonts.bold,
    marginBottom: 10,
  },
  headerSubtitle: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: DefaultTheme.sizes.fontMedium,
    fontFamily: DefaultTheme.fonts.regular,
    lineHeight: 24,
    maxWidth: '85%',
  },
  headerAccent: {
    width: 44,
    height: 4,
    backgroundColor: DefaultTheme.colors.primary,
    borderRadius: 2,
    marginTop: 18,
  },

  /* Card */
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 42,
    borderTopRightRadius: 42,
    borderCurve: 'continuous',
    paddingHorizontal: DefaultTheme.sizes.spacingLarge,
    paddingTop: 44,
  },

  title: {
    fontSize: DefaultTheme.sizes.fontXLarge,
    fontFamily: DefaultTheme.fonts.bold,
    color: DefaultTheme.colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: DefaultTheme.sizes.fontMedium,
    fontFamily: DefaultTheme.fonts.regular,
    color: DefaultTheme.colors.placeholder,
    marginBottom: 34,
    lineHeight: 22,
  },

  sendCode: {
    color: DefaultTheme.colors.primary,
    fontFamily: DefaultTheme.fonts.medium,
    marginBottom: 24,
    marginTop: -6,
    textAlign: 'right',
  },

  buttonSpacing: {
    marginTop: 14,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 28,
  },
  footerText: {
    color: DefaultTheme.colors.placeholder,
    fontFamily: DefaultTheme.fonts.regular,
  },
  loginText: {
    color: DefaultTheme.colors.primary,
    fontFamily: DefaultTheme.fonts.medium,
  },
});
