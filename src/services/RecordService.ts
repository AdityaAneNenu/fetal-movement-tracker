import AsyncStorage from '@react-native-async-storage/async-storage';
import { FetaMovementRecord } from '../types';

const RECORDS_KEY = '@fetal_movement_records';

class RecordService {
  /**
   * Save a new fetal movement record to local storage
   */
  async saveRecord(record: FetaMovementRecord): Promise<void> {
    try {
      const existingRecords = await this.getAllRecords();
      const updatedRecords = [record, ...existingRecords]; // Add new record at the beginning
      await AsyncStorage.setItem(RECORDS_KEY, JSON.stringify(updatedRecords));
    } catch (error) {
      console.error('Error saving record:', error);
      throw new Error('Failed to save record');
    }
  }

  /**
   * Retrieve all saved records from local storage, sorted by date/time (newest first)
   */
  async getAllRecords(): Promise<FetaMovementRecord[]> {
    try {
      const data = await AsyncStorage.getItem(RECORDS_KEY);
      if (!data) {
        return [];
      }
      const records: FetaMovementRecord[] = JSON.parse(data);
      // Sort by timestamp in descending order (newest first)
      return records.sort((a, b) => b.timestamp - a.timestamp);
    } catch (error) {
      console.error('Error retrieving records:', error);
      return [];
    }
  }

  /**
   * Delete a specific record by ID
   */
  async deleteRecord(id: string): Promise<void> {
    try {
      const records = await this.getAllRecords();
      const filtered = records.filter(record => record.id !== id);
      if (filtered.length === 0) {
        await AsyncStorage.removeItem(RECORDS_KEY);
      } else {
        await AsyncStorage.setItem(RECORDS_KEY, JSON.stringify(filtered));
      }
    } catch (error) {
      console.error('Error deleting record:', error);
      throw new Error('Failed to delete record');
    }
  }

  /**
   * Clear all records
   */
  async clearAllRecords(): Promise<void> {
    try {
      await AsyncStorage.removeItem(RECORDS_KEY);
    } catch (error) {
      console.error('Error clearing records:', error);
      throw new Error('Failed to clear records');
    }
  }
}

export default new RecordService();
