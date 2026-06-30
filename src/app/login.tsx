import { Image } from 'expo-image';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Spacing } from '@/constants/theme';

const PRIMARY_BLUE = '#0052FF';
const LABEL_COLOR = '#1A1A1A';
const PLACEHOLDER_COLOR = '#AAAAAA';
const SECONDARY_TEXT = '#888888';
const BORDER_COLOR = '#E0E0E0';
const REQUIRED_COLOR = '#FF0000';

function FieldLabel({ label }: { label: string }) {
  return (
    <Text style={styles.label}>
      {label}
      <Text style={styles.required}>*</Text>
    </Text>
  );
}

function TextField({
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  autoCapitalize = 'none',
}: {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  autoCapitalize?: 'none' | 'words' | 'sentences';
}) {
  return (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor={PLACEHOLDER_COLOR}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      autoCapitalize={autoCapitalize}
    />
  );
}

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <Image
              source={require('@/assets/images/logo presentation-kojo.png')}
              style={styles.logo}
              contentFit="contain"
            />

            <View style={styles.form}>
              <View style={styles.fieldGroup}>
                <FieldLabel label="Phone Number" />
                <View style={styles.phoneRow}>
                  <Pressable style={styles.countryCode}>
                    <Text style={styles.flag}>🇺🇸</Text>
                    <SymbolView
                      name={{ ios: 'chevron.down', android: 'arrow_drop_down', web: 'arrow_drop_down' }}
                      tintColor={LABEL_COLOR}
                      size={16}
                    />
                  </Pressable>
                  <TextInput
                    style={[styles.input, styles.phoneInput]}
                    placeholder="Enter Your Phone Number"
                    placeholderTextColor={PLACEHOLDER_COLOR}
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                  />
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <FieldLabel label="First Name" />
                <TextField
                  placeholder="Enter Your Email"
                  value={firstName}
                  onChangeText={setFirstName}
                  autoCapitalize="words"
                />
              </View>

              <View style={styles.fieldGroup}>
                <FieldLabel label="Last Name" />
                <TextField
                  placeholder="Enter Your Email"
                  value={lastName}
                  onChangeText={setLastName}
                  autoCapitalize="words"
                />
              </View>

              <View style={styles.fieldGroup}>
                <FieldLabel label="Email Address" />
                <TextField
                  placeholder="Enter Your Email"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                />
              </View>

              <Pressable style={styles.biometricRow}>
                <SymbolView
                  name={{ ios: 'touchid', android: 'fingerprint', web: 'fingerprint' }}
                  tintColor={PRIMARY_BLUE}
                  size={22}
                />
                <Text style={styles.biometricText}>Use Biometric Login</Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [styles.loginButton, pressed && styles.pressed]}
                onPress={() => router.replace('/(tabs)')}>
                <Text style={styles.loginButtonText}>Log In</Text>
              </Pressable>

              <View style={styles.keepLoggedInRow}>
                <Text style={styles.keepLoggedInText}>Keep me logged in</Text>
                <Switch
                  value={keepLoggedIn}
                  onValueChange={setKeepLoggedIn}
                  trackColor={{ false: '#E0E0E0', true: PRIMARY_BLUE }}
                  thumbColor="#FFFFFF"
                  ios_backgroundColor="#E0E0E0"
                />
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don&apos;t have an account ?{' '}
              <Text style={styles.signUpLink}>Sign Up</Text>
            </Text>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.five,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.three,
  },
  logo: {
    width: 163,
    height: 86,
    alignSelf: 'center',
    marginBottom: Spacing.five,
  },
  form: {
    gap: Spacing.four,
  },
  fieldGroup: {
    gap: Spacing.two,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: LABEL_COLOR,
  },
  required: {
    color: REQUIRED_COLOR,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    borderRadius: 10,
    paddingHorizontal: Spacing.three,
    fontSize: 14,
    color: LABEL_COLOR,
    backgroundColor: '#FFFFFF',
  },
  phoneRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  countryCode: {
    height: 48,
    minWidth: 72,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: Spacing.two,
    backgroundColor: '#FFFFFF',
  },
  flag: {
    fontSize: 18,
  },
  phoneInput: {
    flex: 1,
  },
  biometricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  biometricText: {
    fontSize: 14,
    color: SECONDARY_TEXT,
    fontWeight: '400',
  },
  loginButton: {
    height: 52,
    backgroundColor: PRIMARY_BLUE,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.two,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.85,
  },
  keepLoggedInRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.one,
  },
  keepLoggedInText: {
    fontSize: 14,
    color: SECONDARY_TEXT,
  },
  footer: {
    paddingHorizontal: Spacing.five,
    paddingVertical: Spacing.four,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: SECONDARY_TEXT,
    textAlign: 'center',
  },
  signUpLink: {
    color: PRIMARY_BLUE,
    fontWeight: '700',
  },
});
