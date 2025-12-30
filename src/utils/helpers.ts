/**
 * Generate unique ID for records
 */
export const generateId = (): string => {
  return `record_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Format seconds to MM:SS format
 */
export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Get current date in YYYY-MM-DD format
 */
export const getCurrentDate = (): string => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

/**
 * Get current time in HH:mm format
 */
export const getCurrentTime = (): string => {
  const now = new Date();
  return now.toTimeString().slice(0, 5); // HH:mm format
};

/**
 * Format date to readable format (e.g., "Sunday • 12 Oct 2025")
 */
export const formatDateForDisplay = (dateString: string): string => {
  const date = new Date(dateString + 'T00:00:00');
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  };
  return date.toLocaleDateString('en-US', options).replace(', ', ' • ');
};

/**
 * Format duration to display format (e.g., "12 mins")
 */
export const formatDuration = (minutes: number, seconds: number): string => {
  if (minutes === 0) {
    return `${seconds}s`;
  }
  return `${minutes}m${seconds > 0 ? ` ${seconds}s` : ''}`;
};
