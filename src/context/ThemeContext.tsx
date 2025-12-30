import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface ThemeColors {
  // Background colors
  background: string;
  surface: string;
  card: string;
  
  // Text colors
  text: string;
  textSecondary: string;
  textTertiary: string;
  
  // Primary colors
  primary: string;
  primaryText: string;
  
  // Status colors
  accent: string;
  error: string;
  success: string;
  
  // Border colors
  border: string;
  borderLight: string;
  
  // Counter specific
  counterBackground: string;
  counterText: string;
  timerText: string;
  
  // Status bar
  statusBar: 'light-content' | 'dark-content';
}

const lightTheme: ThemeColors = {
  background: '#fafafa',
  surface: '#ffffff',
  card: '#ffffff',
  
  text: '#000000',
  textSecondary: '#666666',
  textTertiary: '#999999',
  
  primary: '#FF6B6B',
  primaryText: '#ffffff',
  
  accent: '#FF6B6B',
  error: '#FF4444',
  success: '#4CAF50',
  
  border: '#dddddd',
  borderLight: '#f0f0f0',
  
  counterBackground: '#000000',
  counterText: '#ffffff',
  timerText: '#FF4444',
  
  statusBar: 'dark-content',
};

const darkTheme: ThemeColors = {
  background: '#121212',
  surface: '#1E1E1E',
  card: '#2C2C2C',
  
  text: '#FFFFFF',
  textSecondary: '#B0B0B0',
  textTertiary: '#808080',
  
  primary: '#FF8A8A',
  primaryText: '#000000',
  
  accent: '#FF8A8A',
  error: '#FF6666',
  success: '#66BB6A',
  
  border: '#3A3A3A',
  borderLight: '#2A2A2A',
  
  counterBackground: '#FF8A8A',
  counterText: '#000000',
  timerText: '#FF8A8A',
  
  statusBar: 'light-content',
};

interface ThemeContextType {
  theme: ThemeColors;
  isDarkMode: boolean;
  toggleTheme: () => void;
  setThemeMode: (mode: 'light' | 'dark' | 'auto') => void;
  themeMode: 'light' | 'dark' | 'auto';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = '@app_theme_mode';

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<'light' | 'dark' | 'auto'>('auto');
  
  // Load saved theme preference
  useEffect(() => {
    loadThemePreference();
  }, []);
  
  const loadThemePreference = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'auto') {
        setThemeMode(savedTheme);
      }
    } catch (error) {
      console.error('Error loading theme preference:', error);
    }
  };
  
  const saveThemePreference = async (mode: 'light' | 'dark' | 'auto') => {
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch (error) {
      console.error('Error saving theme preference:', error);
    }
  };
  
  const isDarkMode = 
    themeMode === 'dark' || 
    (themeMode === 'auto' && systemColorScheme === 'dark');
  
  const theme = isDarkMode ? darkTheme : lightTheme;
  
  const toggleTheme = () => {
    const newMode = isDarkMode ? 'light' : 'dark';
    setThemeMode(newMode);
    saveThemePreference(newMode);
  };
  
  const handleSetThemeMode = (mode: 'light' | 'dark' | 'auto') => {
    setThemeMode(mode);
    saveThemePreference(mode);
  };
  
  return (
    <ThemeContext.Provider 
      value={{ 
        theme, 
        isDarkMode, 
        toggleTheme, 
        setThemeMode: handleSetThemeMode,
        themeMode 
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
