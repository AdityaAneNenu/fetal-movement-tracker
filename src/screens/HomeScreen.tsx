import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Image,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { useFocusEffect as useNavFocusEffect } from '@react-navigation/native';
import RecordService from '../services/RecordService';
import { FetaMovementRecord } from '../types';
import { formatDateForDisplay, formatDuration } from '../utils/helpers';
import { useTheme } from '../context/ThemeContext';

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [records, setRecords] = useState<FetaMovementRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const { theme, isDarkMode, toggleTheme } = useTheme();

  useNavFocusEffect(
    React.useCallback(() => {
      loadRecords();
    }, [])
  );

  const loadRecords = async () => {
    setLoading(true);
    try {
      const fetchedRecords = await RecordService.getAllRecords();
      setRecords(fetchedRecords);
    } catch (error) {
      console.error('Error loading records:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRecordPress = (record: FetaMovementRecord) => {
    navigation.navigate('RecordDetail', { record });
  };

  const renderRecordItem = ({ item }: { item: FetaMovementRecord }) => {
    const dateDisplay = formatDateForDisplay(item.date);
    const durationDisplay = formatDuration(item.durationMinutes, item.durationSeconds);

    return (
      <TouchableOpacity
        style={[styles.recordCard, { backgroundColor: theme.card, borderColor: theme.border }]}
        onPress={() => handleRecordPress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.recordContent}>
          <View style={styles.dateSection}>
            <Text style={[styles.dateText, { color: theme.text }]}>{dateDisplay}</Text>
          </View>
          <Text style={[styles.timeText, { color: theme.textSecondary }]}>{durationDisplay}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={[styles.emptyText, { color: theme.textSecondary }]}>No records yet</Text>
      <Text style={[styles.emptySubtext, { color: theme.textTertiary }]}>Start tracking your fetal movements</Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />
      
      {/* Header Section */}
      <View style={[styles.header, { borderBottomColor: theme.borderLight }]}>
        <View style={styles.headerLeft}>
          <Text style={[styles.headerTitle, { color: theme.text }]}>DFM (Kick counter)</Text>
          <View style={[styles.kickBadge, { backgroundColor: theme.accent }]}>
            <Text style={styles.kickBadgeIcon}>🔥</Text>
            <Text style={[styles.kickBadgeText, { color: '#fff' }]}>0</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity 
            style={styles.themeToggle} 
            onPress={toggleTheme}
            activeOpacity={0.7}
          >
            <View style={[styles.themeToggleInner, { backgroundColor: theme.surface, borderColor: theme.border, borderWidth: 1 }]}>
              <View style={[styles.themeIndicator, { 
                backgroundColor: isDarkMode ? '#FFD700' : '#333',
                alignSelf: isDarkMode ? 'flex-end' : 'flex-start'
              }]} />
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveButton} disabled>
            <Text style={[styles.saveButtonText, { color: theme.textTertiary }]}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Featured Article Section */}
      <View style={styles.articleSection}>
        <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>Lorem Articles</Text>
        <View style={[styles.articleCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=300&h=200&fit=crop',
            }}
            style={styles.articleImage}
          />
          <View style={styles.articleContent}>
            <Text style={[styles.articleTitle, { color: theme.text }]}>Lorem Articles</Text>
            <Text style={[styles.articleSubtitle, { color: theme.textSecondary }]}>DFM (fetal movement)</Text>
          </View>
        </View>
      </View>

      {/* Counter Button */}
      <TouchableOpacity
        style={[styles.counterButton, { backgroundColor: theme.card, borderColor: theme.border }]}
        onPress={() => navigation.navigate('Counter')}
        activeOpacity={0.8}
      >
        <Text style={[styles.counterButtonText, { color: theme.text }]}>Record fetal movement</Text>
      </TouchableOpacity>

      {/* Past Records Section */}
      <View style={styles.pastRecordsHeader}>
        <Text style={[styles.pastRecordsTitle, { color: theme.text }]}>Past records</Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.accent} />
        </View>
      ) : records.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={records}
          renderItem={renderRecordItem}
          keyExtractor={(item: FetaMovementRecord) => item.id}
          scrollEnabled={true}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  kickBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  kickBadgeIcon: {
    fontSize: 12,
  },
  kickBadgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  themeToggle: {
    width: 44,
    height: 24,
    justifyContent: 'center',
  },
  themeToggleInner: {
    width: 44,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  themeIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  saveButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  saveButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  articleSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  articleCard: {
    flexDirection: 'row',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  articleImage: {
    width: 120,
    height: 100,
    backgroundColor: '#e8e8e8',
  },
  articleContent: {
    flex: 1,
    padding: 14,
    justifyContent: 'center',
  },
  articleTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
  },
  articleSubtitle: {
    fontSize: 13,
  },
  counterButton: {
    marginHorizontal: 16,
    marginBottom: 24,
    paddingVertical: 18,
    borderRadius: 30,
    borderWidth: 1.5,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  counterButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  pastRecordsHeader: {
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  pastRecordsTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  recordCard: {
    marginHorizontal: 16,
    marginBottom: 10,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  recordContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateSection: {
    flex: 1,
  },
  dateText: {
    fontSize: 15,
    fontWeight: '600',
  },
  timeText: {
    fontSize: 15,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: 20,
  },
});

export default HomeScreen;
