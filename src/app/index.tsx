import { Image } from 'expo-image';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

const PRIMARY_BLUE = '#0052FF';

export default function OnboardingScreen() {
  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <Image
          source={require('@/assets/images/website illustration-01 1.png')}
          style={styles.illustration}
        />

        <View style={styles.textSection}>
          <ThemedText style={styles.title}>Your Credit Score</ThemedText>
          <ThemedText style={styles.description}>
            We provide you with the tools to monitor, understand, and improve your credit score.
          </ThemedText>
        </View>

        <View style={styles.footer}>
          <View style={styles.buttonRing}>
            <Pressable
              style={({ pressed }) => [styles.button, pressed && styles.pressed]}
              onPress={() => router.replace('/(tabs)/index')}>
              <SymbolView
                name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
                tintColor="#FFFFFF"
                size={22}
                weight="semibold"
              />
            </Pressable>
          </View>
        </View>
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
  illustration: {
    width: '100%',
    height: '52%',
    marginTop: Spacing.two,
  },
  textSection: {
    flex: 1,
    paddingHorizontal: Spacing.five,
    paddingTop: Spacing.five,
    gap: Spacing.three,
  },
  title: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '700',
    color: '#000000',
    textAlign: 'left',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400',
    color: '#1A1A1A',
    textAlign: 'left',
    maxWidth: 320,
  },
  footer: {
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.five,
    paddingBottom: Spacing.five,
  },
  buttonRing: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: PRIMARY_BLUE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: PRIMARY_BLUE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
});
