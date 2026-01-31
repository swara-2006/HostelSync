import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

/* ---------- COLORS (from your colors.ts) ---------- */
import { Colors } from '../../constants/colors';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Soft abstract background */}
      <View style={styles.backgroundAccent} />

      {/* Login Card */}
      <View style={styles.card}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Login to continue</Text>

        {/* Email */}
        <View style={styles.inputContainer}>
          <Ionicons name="mail" size={20} color={Colors.grayLight1} />
          <TextInput
            placeholder="Email address"
            placeholderTextColor={Colors.grayLight1}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            style={styles.input}
          />
        </View>

        {/* Password */}
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed" size={20} color={Colors.grayLight1} />
          <TextInput
            placeholder="Password"
            placeholderTextColor={Colors.grayLight1}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
          />
        </View>

        {/* Forgot password */}
        <TouchableOpacity style={styles.forgotWrapper}>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity style={styles.button} activeOpacity={0.9}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Don’t have an account?</Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/signup')}>
            <Text style={styles.signupText}> Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlue,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  backgroundAccent: {
    position: 'absolute',
    top: -120,
    left: -80,
    right: -80,
    height: 260,
    backgroundColor: Colors.darkBrown,
    opacity: 0.25,
    borderBottomLeftRadius: 220,
    borderBottomRightRadius: 220,
  },

  card: {
    backgroundColor: Colors.offWhite,
    borderRadius: 36,
    paddingVertical: 42,
    paddingHorizontal: 28,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 12,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.darkBlue,
    textAlign: 'center',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 15,
    color: Colors.grayLight1,
    textAlign: 'center',
    marginBottom: 32,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    paddingHorizontal: 18,
    marginBottom: 18,
    backgroundColor: '#fff',
    borderRadius: 28,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },

  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    color: Colors.darkBlue,
  },

  forgotWrapper: {
    alignItems: 'flex-end',
    marginBottom: 22,
    marginTop: -6,
  },

  forgotText: {
    fontSize: 13,
    color: Colors.orange,
    fontWeight: '500',
  },

  button: {
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.orange,
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: Colors.orange,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    letterSpacing: 0.4,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 28,
  },

  footerText: {
    color: Colors.grayLight1,
  },

  signupText: {
    color: Colors.lightOrange,
    fontWeight: '600',
  },
});
