/**
 * Test Data Generator
 * Use this to populate the app with sample records for testing
 * 
 * To use:
 * 1. Add this content to a new screen or to App.tsx temporarily
 * 2. Call generateTestData() on app startup
 * 3. Remove after testing
 */

import { FetaMovementRecord } from './src/types';
import RecordService from './src/services/RecordService';

export const generateTestData = async () => {
  const testRecords: FetaMovementRecord[] = [
    {
      id: 'test_1',
      date: '2025-10-12',
      time: '09:30',
      durationMinutes: 12,
      durationSeconds: 45,
      kickCount: 10,
      timestamp: Date.now() - 86400000 * 3, // 3 days ago
    },
    {
      id: 'test_2',
      date: '2025-10-11',
      time: '14:15',
      durationMinutes: 10,
      durationSeconds: 32,
      kickCount: 10,
      timestamp: Date.now() - 86400000 * 4, // 4 days ago
    },
    {
      id: 'test_3',
      date: '2025-10-10',
      time: '08:45',
      durationMinutes: 11,
      durationSeconds: 23,
      kickCount: 10,
      timestamp: Date.now() - 86400000 * 5, // 5 days ago
    },
    {
      id: 'test_4',
      date: '2025-10-09',
      time: '16:00',
      durationMinutes: 9,
      durationSeconds: 15,
      kickCount: 10,
      timestamp: Date.now() - 86400000 * 6, // 6 days ago
    },
  ];

  try {
    for (const record of testRecords) {
      await RecordService.saveRecord(record);
    }
    console.log('Test data generated successfully');
  } catch (error) {
    console.error('Error generating test data:', error);
  }
};

// Usage in App.tsx (temporary):
/*
import { generateTestData } from './testDataGenerator';

export default function App() {
  useEffect(() => {
    generateTestData(); // Call once for testing
  }, []);

  // ... rest of component
}
*/
