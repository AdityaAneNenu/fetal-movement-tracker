import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import { useTheme } from '../context/ThemeContext';

interface InfoBottomSheetProps {
  isVisible: boolean;
  onClose: () => void;
}

const InfoBottomSheet: React.FC<InfoBottomSheetProps> = ({ isVisible, onClose }: InfoBottomSheetProps) => {
  const { theme } = useTheme();
  
  const steps = [
    'Choose a time when you are least distracted or when you typically feel the fetus move.',
    'Get comfortable. Lie on your left side or sit with your legs propped up.',
    'Place your hands on your belly.',
    'Start a timer or watch the clock.',
    'Count each kick. Keep counting until you get to 10 kicks / flutters / swishes / rolls.',
    'Once you reach 10 kicks, jot down how many minutes it took.',
  ];

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      style={styles.modal}
      onSwipeComplete={onClose}
      swipeDirection="down"
      propagateSwipe
    >
      <View style={[styles.container, { backgroundColor: theme.surface }]}>
        <View style={[styles.dragHandle, { backgroundColor: theme.border }]} />
        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          scrollEnabled={true}
        >
          <Text style={[styles.title, { color: theme.text }]}>Steps to count fetal kicks</Text>

          {steps.map((step, index) => (
            <View key={index} style={styles.stepContainer}>
              <View style={[styles.bulletPoint, { backgroundColor: theme.card }]}>
                <Text style={[styles.bulletNumber, { color: theme.accent }]}>{index + 1}</Text>
              </View>
              <Text style={[styles.stepText, { color: theme.textSecondary }]}>{step}</Text>
            </View>
          ))}

          <View style={styles.spacer} />
        </ScrollView>

        <View style={[styles.footer, { borderTopColor: theme.borderLight }]}>
          <TouchableOpacity
            style={[styles.closeButton, { backgroundColor: theme.card, borderColor: theme.border }]}
            onPress={onClose}
            activeOpacity={0.8}
          >
            <Text style={[styles.closeButtonText, { color: theme.text }]}>Got it</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  container: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: Dimensions.get('window').height * 0.85,
    paddingHorizontal: 20,
  },
  dragHandle: {
    width: 40,
    height: 5,
    borderRadius: 2.5,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 12,
  },
  content: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 20,
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: 18,
    alignItems: 'flex-start',
  },
  bulletPoint: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    marginTop: 2,
  },
  bulletNumber: {
    fontSize: 16,
    fontWeight: '700',
  },
  stepText: {
    fontSize: 15,
    lineHeight: 22,
    flex: 1,
    marginTop: 4,
  },
  spacer: {
    height: 20,
  },
  footer: {
    paddingVertical: 16,
    paddingHorizontal: 4,
    borderTopWidth: 1,
  },
  closeButton: {
    borderWidth: 1.5,
    borderRadius: 28,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 12,
  },
  closeButtonText: {
    fontSize: 17,
    fontWeight: '600',
  },
});

export default InfoBottomSheet;
