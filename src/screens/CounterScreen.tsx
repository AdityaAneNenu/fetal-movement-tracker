import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  StatusBar,
} from 'react-native';
import { Accelerometer } from 'expo-sensors';
import RecordService from '../services/RecordService';
import { FetaMovementRecord } from '../types';
import { generateId, formatTime, getCurrentDate, getCurrentTime } from '../utils/helpers';
import InfoBottomSheet from '../components/InfoBottomSheet';
import { useTheme } from '../context/ThemeContext';

interface CounterScreenProps {
  navigation: any;
}

const CounterScreen: React.FC<CounterScreenProps> = ({ navigation }) => {
  const [kickCount, setKickCount] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [infoModalVisible, setInfoModalVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const { theme } = useTheme();
  const accelerometerSubscription = useRef<any>(null);
  const lastKickTime = useRef<number>(0);
  const KICK_THRESHOLD = 1.5; // Acceleration threshold for kick detection
  const KICK_COOLDOWN = 800; // Minimum ms between kicks

  // Timer effect
  useEffect(() => {
    if (isRunning) {
      if (!startTimeRef.current) {
        startTimeRef.current = Date.now() - elapsedSeconds * 1000;
      }

      timerRef.current = setInterval(() => {
        const now = Date.now();
        const elapsed = Math.floor((now - startTimeRef.current!) / 1000);
        setElapsedSeconds(elapsed);

        // Auto-stop at 10 minutes (600 seconds) as a safety measure
        if (elapsed >= 600) {
          setIsRunning(false);
          if (timerRef.current) {
            clearInterval(timerRef.current);
          }
        }
      }, 100);

      return () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
      };
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  }, [isRunning]);

  // Accelerometer for kick detection
  useEffect(() => {
    if (isRunning && kickCount < 10) {
      Accelerometer.setUpdateInterval(100);
      
      accelerometerSubscription.current = Accelerometer.addListener(({ x, y, z }) => {
        const acceleration = Math.sqrt(x * x + y * y + z * z);
        const now = Date.now();
        
        if (acceleration > KICK_THRESHOLD && now - lastKickTime.current > KICK_COOLDOWN) {
          lastKickTime.current = now;
          setKickCount(prev => {
            const newCount = prev + 1;
            if (newCount >= 10) {
              setIsRunning(false);
            }
            return newCount;
          });
        }
      });
    } else {
      if (accelerometerSubscription.current) {
        accelerometerSubscription.current.remove();
        accelerometerSubscription.current = null;
      }
    }

    return () => {
      if (accelerometerSubscription.current) {
        accelerometerSubscription.current.remove();
      }
    };
  }, [isRunning, kickCount]);

  // Start/pause timer
  const handleStartPause = () => {
    if (kickCount >= 10) {
      return;
    }
    
    if (!isRunning && elapsedSeconds === 0) {
      // Starting fresh
      setIsRunning(true);
      startTimeRef.current = Date.now();
    } else if (!isRunning && elapsedSeconds > 0) {
      // Resuming
      setIsRunning(true);
      startTimeRef.current = Date.now() - elapsedSeconds * 1000;
    } else {
      // Pausing
      setIsRunning(false);
    }
  };

  const handleKickCounterClick = handleStartPause;

  const handleSave = async () => {
    if (kickCount === 0) {
      Alert.alert('No data', 'Please count at least one kick before saving.');
      return;
    }

    try {
      const minutes = Math.floor(elapsedSeconds / 60);
      const seconds = elapsedSeconds % 60;

      const record: FetaMovementRecord = {
        id: generateId(),
        date: getCurrentDate(),
        time: getCurrentTime(),
        durationMinutes: minutes,
        durationSeconds: seconds,
        kickCount: kickCount,
        timestamp: Date.now(),
      };

      await RecordService.saveRecord(record);

      // Reset state
      setKickCount(0);
      setElapsedSeconds(0);
      setIsRunning(false);
      startTimeRef.current = null;

      // Navigate back to home
      Alert.alert('Success', 'Session saved successfully', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      console.error('Error saving record:', error);
      Alert.alert('Error', 'Failed to save the session. Please try again.');
    }
  };

  const handleGoBack = () => {
    if (kickCount > 0 || elapsedSeconds > 0) {
      Alert.alert(
        'Discard changes?',
        'Your recording will not be saved.',
        [
          {
            text: 'Cancel',
            onPress: () => {},
            style: 'cancel',
          },
          {
            text: 'Discard',
            onPress: () => {
              setKickCount(0);
              setElapsedSeconds(0);
              setIsRunning(false);
              startTimeRef.current = null;
              navigation.goBack();
            },
            style: 'destructive',
          },
        ]
      );
    } else {
      navigation.goBack();
    }
  };

  const timeDisplay = formatTime(elapsedSeconds);
  const isCountComplete = kickCount >= 10;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.borderLight }]}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <Text style={[styles.backButtonText, { color: theme.text }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Record DFM</Text>
        <TouchableOpacity
          onPress={() => setInfoModalVisible(true)}
          style={[styles.infoButton, { backgroundColor: theme.surface }]}
        >
          <Text style={[styles.infoButtonText, { color: theme.textSecondary }]}>ℹ</Text>
        </TouchableOpacity>
      </View>

      {/* Instructions Section */}
      <View style={[styles.instructionsContainer, { backgroundColor: theme.surface }]}>
        <Text style={[styles.instructionsTitle, { color: theme.textSecondary }]}>
          Stop recording after 10 kicks
        </Text>
      </View>

      {/* Main Counter Area */}
      <View style={styles.mainContent}>
        {/* Timer Display */}
        <Text style={[styles.timerText, { color: theme.timerText }]}>
          {timeDisplay}
        </Text>

        {/* Counter Button */}
        <TouchableOpacity
          style={[
            styles.countButton,
            { 
              backgroundColor: isCountComplete ? theme.surface : (isRunning ? '#000' : theme.card),
              borderColor: theme.border,
              borderWidth: isRunning ? 0 : 2
            }
          ]}
          onPress={handleKickCounterClick}
          activeOpacity={0.85}
          disabled={isCountComplete}
        >
          {isRunning ? (
            <View style={styles.stopIcon}>
              <View style={[styles.stopSquare, { backgroundColor: '#fff' }]} />
            </View>
          ) : (
            <View style={[styles.playIcon, { borderLeftColor: theme.text }]} />
          )}
        </TouchableOpacity>

        {/* Kick Count Display */}
        <Text style={[styles.kickCountText, { color: theme.textSecondary }]}>
          {kickCount} / 10 kicks
        </Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.saveButton, { backgroundColor: theme.card, borderColor: theme.border }]}
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <Text style={[styles.saveButtonText, { color: theme.text }]}>Save</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.linkButton]}
          onPress={() => setInfoModalVisible(true)}
          activeOpacity={0.7}
        >
          <Text style={[styles.linkButtonText, { color: theme.textSecondary }]}>
            What if I am not getting enough kicks?
          </Text>
        </TouchableOpacity>
      </View>

      {/* Info Bottom Sheet */}
      <InfoBottomSheet
        isVisible={infoModalVisible}
        onClose={() => setInfoModalVisible(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 28,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
  },
  infoButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoButtonText: {
    fontSize: 20,
    fontWeight: '600',
  },
  instructionsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    alignItems: 'center',
  },
  instructionsTitle: {
    fontSize: 15,
    fontWeight: '500',
    textAlign: 'center',
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  timerText: {
    fontSize: 72,
    fontWeight: '300',
    letterSpacing: 4,
    marginBottom: 40,
  },
  countButton: {
    width: 100,
    height: 100,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  stopIcon: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stopSquare: {
    width: 24,
    height: 24,
    borderRadius: 2,
  },
  playIcon: {
    width: 0,
    height: 0,
    borderLeftWidth: 28,
    borderTopWidth: 18,
    borderBottomWidth: 18,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    marginLeft: 6,
  },
  kickCountText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 16,
  },
  saveButton: {
    borderWidth: 1.5,
    borderRadius: 30,
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  saveButtonText: {
    fontSize: 17,
    fontWeight: '600',
  },
  linkButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  linkButtonText: {
    fontSize: 14,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
});

export default CounterScreen;
