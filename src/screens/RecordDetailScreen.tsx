import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { FetaMovementRecord } from '../types';
import { formatDateForDisplay, formatDuration } from '../utils/helpers';

interface RecordDetailScreenProps {
  navigation: any;
  route: {
    params: {
      record: FetaMovementRecord;
    };
  };
}

const RecordDetailScreen: React.FC<RecordDetailScreenProps> = ({ navigation, route }) => {
  const { theme } = useTheme();
  const { record } = route.params;

  const dateDisplay = formatDateForDisplay(record.date);
  const durationDisplay = formatDuration(record.durationMinutes, record.durationSeconds);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.borderLight }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={[styles.backButtonText, { color: theme.text }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Record Details</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Summary Card */}
        <View style={[styles.summaryCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Session Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>Date</Text>
            <Text style={[styles.value, { color: theme.text }]}>{dateDisplay}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>Time Started</Text>
            <Text style={[styles.value, { color: theme.text }]}>{record.time}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>Duration</Text>
            <Text style={[styles.value, { color: theme.text }]}>{durationDisplay}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>Total Kicks</Text>
            <Text style={[styles.value, { color: theme.accent }]}>{record.kickCount} kicks</Text>
          </View>
        </View>

        {/* Details Card */}
        <View style={[styles.detailsCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Details</Text>
          
          <View style={styles.detailItem}>
            <View style={[styles.iconCircle, { backgroundColor: theme.surface }]}>
              <View style={[styles.iconDot, { backgroundColor: theme.primary }]} />
            </View>
            <View style={styles.detailTextContainer}>
              <Text style={[styles.detailTitle, { color: theme.text }]}>Recording Duration</Text>
              <Text style={[styles.detailDescription, { color: theme.textSecondary }]}>
                {record.durationMinutes} minutes and {record.durationSeconds} seconds
              </Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <View style={[styles.iconCircle, { backgroundColor: theme.surface }]}>
              <View style={[styles.iconDot, { backgroundColor: theme.primary }]} />
            </View>
            <View style={styles.detailTextContainer}>
              <Text style={[styles.detailTitle, { color: theme.text }]}>Kick Count</Text>
              <Text style={[styles.detailDescription, { color: theme.textSecondary }]}>
                {record.kickCount} fetal movements detected during this session
              </Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <View style={[styles.iconCircle, { backgroundColor: theme.surface }]}>
              <View style={[styles.iconDot, { backgroundColor: theme.primary }]} />
            </View>
            <View style={styles.detailTextContainer}>
              <Text style={[styles.detailTitle, { color: theme.text }]}>Session Date</Text>
              <Text style={[styles.detailDescription, { color: theme.textSecondary }]}>
                Recorded on {dateDisplay} at {record.time}
              </Text>
            </View>
          </View>
        </View>

        {/* Info Card */}
        <View style={[styles.infoCard, { backgroundColor: theme.surface }]}>
          <Text style={[styles.infoText, { color: theme.textSecondary }]}>
            This session tracked {record.kickCount} fetal movements over a period of {durationDisplay}. 
            Regular monitoring helps ensure your baby's well-being.
          </Text>
        </View>
      </ScrollView>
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
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  summaryCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
  },
  detailsCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  detailTextContainer: {
    flex: 1,
    paddingTop: 4,
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  detailDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  infoCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
  },
});

export default RecordDetailScreen;
