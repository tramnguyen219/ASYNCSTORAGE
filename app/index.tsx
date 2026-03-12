
import React, { useState, useEffect } from 'react';
import { View, Switch, StyleSheet } from 'react-native';
import AppCard from '@/components/app_card';
import { storage, STORAGE_KEYS } from '@/lib/storage';
import { theme } from '@/styles/theme';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleNotificationsToggle = async () => {
    const newValue = !notifications;
    setNotifications(newValue);
    await storage.set(STORAGE_KEYS.NOTIFICATIONS, newValue);
  };

  
  const handleDarkModeToggle = async () => {
    const newValue = !darkMode;
    setDarkMode(newValue);
    await storage.set(STORAGE_KEYS.THEME, newValue);
  };

  
  useEffect(() => {
    const loadSettings = async () => {
      // Load notifications
      const notificationsValue = await storage.get(STORAGE_KEYS.NOTIFICATIONS);
      if (notificationsValue !== null) {
        setNotifications(notificationsValue as boolean);
      }

      // Load theme
      const themeValue = await storage.get(STORAGE_KEYS.THEME);
      if (themeValue !== null) {
        setDarkMode(themeValue as boolean);
      }
    };

    loadSettings();
  }, []);

  return (
    <View style={styles.container}>
      {/* Notifications Card */}
      <AppCard
        title="Notifications"
        subtitle="Receive notifications"
        right={
          <Switch
            value={notifications}
            onValueChange={handleNotificationsToggle}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
          />
        }
      />

      {/* Dark Mode Card */}
      <AppCard
        title="Dark Mode"
        subtitle="Use dark theme"
        right={
          <Switch
            value={darkMode}
            onValueChange={handleDarkModeToggle}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.screen,
  },
});