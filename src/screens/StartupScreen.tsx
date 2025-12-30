import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Animated,
  Image,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

interface StartupScreenProps {
  navigation: any;
}

const StartupScreen: React.FC<StartupScreenProps> = ({ navigation }) => {
  const { theme } = useTheme();
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);
  const progressAnim = new Animated.Value(0);

  useEffect(() => {
    // Animate entrance
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: false,
      }),
    ]).start();

    // Auto navigate after 3 seconds
    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  const handleSkip = () => {
    navigation.replace('Home');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar
        barStyle={theme.text === '#1F2937' ? 'dark-content' : 'light-content'}
        backgroundColor={theme.background}
      />

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* App Icon/Logo */}
        <View style={[styles.iconContainer, { backgroundColor: theme.primary }]}>
          <Image
            source={require('../../assets/logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        {/* App Name */}
        <Text style={[styles.title, { color: theme.text }]}>
          Fetal Movement Tracker
        </Text>

        {/* Tagline */}
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Track every precious moment
        </Text>

        {/* Feature highlights */}
        <View style={styles.features}>
          <View style={styles.featureItem}>
            <View style={[styles.bullet, { backgroundColor: theme.textSecondary }]} />
            <Text style={[styles.featureText, { color: theme.textSecondary }]}>
              Automatic Detection
            </Text>
          </View>
          <View style={styles.featureItem}>
            <View style={[styles.bullet, { backgroundColor: theme.textSecondary }]} />
            <Text style={[styles.featureText, { color: theme.textSecondary }]}>
              Dark Mode Support
            </Text>
          </View>
          <View style={styles.featureItem}>
            <View style={[styles.bullet, { backgroundColor: theme.textSecondary }]} />
            <Text style={[styles.featureText, { color: theme.textSecondary }]}>
              Secure Storage
            </Text>
          </View>
        </View>
      </Animated.View>

      {/* Skip button */}
      <TouchableOpacity
        style={styles.skipButton}
        onPress={handleSkip}
        activeOpacity={0.7}
      >
        <Text style={[styles.skipText, { color: theme.primary }]}>
          Skip →
        </Text>
      </TouchableOpacity>

      {/* Loading indicator */}
      <View style={styles.loadingContainer}>
        <View style={[styles.loadingBar, { backgroundColor: theme.border }]}>
          <Animated.View
            style={[
              styles.loadingProgress,
              {
                backgroundColor: theme.primary,
                width: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    marginBottom: 40,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    overflow: 'hidden',
  },
  logoImage: {
    width: '80%',
    height: '80%',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
  },
  features: {
    gap: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  featureText: {
    fontSize: 15,
  },
  skipButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    padding: 12,
  },
  skipText: {
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    position: 'absolute',
    bottom: 40,
    width: '80%',
  },
  loadingBar: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  loadingProgress: {
    height: '100%',
    borderRadius: 2,
  },
});

export default StartupScreen;
