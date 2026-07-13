import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Switch,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Appbar,
  Card,
  IconButton,
  MD3LightTheme as DefaultTheme,
  PaperProvider,
  Text as PaperText,
  Divider,
} from 'react-native-paper';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0878be',
    secondary: '#f3d900',
  },
};

import { useAppTheme } from '../../context/ThemeContext';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { isDark, toggleTheme, colors } = useAppTheme();

  // Toggle states
  const [pushNotifications, setPushNotifications] = useState(true);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [offerAlerts, setOfferAlerts] = useState(false);
  const [biometricLogin, setBiometricLogin] = useState(false);
  const [locationAccess, setLocationAccess] = useState(true);

  const settingSections = [
    {
      title: 'Notifications',
      icon: 'bell-outline',
      color: isDark ? 'rgba(8,120,190,0.15)' : '#eef8fc',
      items: [
        {
          label: 'Push Notifications',
          desc: 'Receive order and app updates',
          value: pushNotifications,
          onChange: setPushNotifications,
        },
        {
          label: 'Order Updates',
          desc: 'Get notified on delivery status',
          value: orderUpdates,
          onChange: setOrderUpdates,
        },
        {
          label: 'Offers & Promotions',
          desc: 'Discounts, deals and seasonal offers',
          value: offerAlerts,
          onChange: setOfferAlerts,
        },
      ],
    },
    {
      title: 'Security',
      icon: 'shield-lock-outline',
      color: isDark ? 'rgba(22,163,74,0.15)' : '#eefcf5',
      items: [
        {
          label: 'Biometric Login',
          desc: 'Use fingerprint or Face ID to sign in',
          value: biometricLogin,
          onChange: setBiometricLogin,
        },
      ],
    },
    {
      title: 'Preferences',
      icon: 'tune',
      color: isDark ? 'rgba(217,119,6,0.15)' : '#fff9e6',
      items: [
        {
          label: 'Dark Mode',
          desc: 'Switch to dark app theme',
          value: isDark,
          onChange: toggleTheme,
        },
        {
          label: 'Location Access',
          desc: 'Allow app to detect your location',
          value: locationAccess,
          onChange: setLocationAccess,
        },
      ],
    },
  ];

  const actionItems = [
    {
      id: 'language',
      label: 'Language',
      sub: 'English (India)',
      icon: 'translate',
      color: isDark ? 'rgba(124,58,237,0.15)' : '#f5f0fa',
    },
    {
      id: 'privacy',
      label: 'Privacy Policy',
      sub: 'Read our data usage terms',
      icon: 'shield-account-outline',
      color: isDark ? 'rgba(22,163,74,0.15)' : '#eefcf5',
    },
    {
      id: 'terms',
      label: 'Terms & Conditions',
      sub: 'User agreement details',
      icon: 'file-document-outline',
      color: isDark ? 'rgba(8,120,190,0.15)' : '#eef8fc',
    },
    {
      id: 'about',
      label: 'About FirstMED',
      sub: 'App version 2.4.1',
      icon: 'information-outline',
      color: isDark ? 'rgba(217,119,6,0.15)' : '#fff9e6',
    },
  ];

  return (
    <PaperProvider theme={theme}>
      <View style={[styles.container, { backgroundColor: colors.background, paddingBottom: insets.bottom }]}>
        <Appbar.Header style={styles.header}>
          <Appbar.BackAction color="#ffffff" onPress={() => navigation.navigate('Account')} />
          <Appbar.Content title="Settings" titleStyle={styles.headerTitle} />
        </Appbar.Header>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

          {/* Toggle Settings */}
          {settingSections.map((section) => (
            <Card key={section.title} style={[styles.sectionCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]} mode="contained">
              <View style={styles.sectionTitleRow}>
                <View style={[styles.sectionIconBg, { backgroundColor: section.color }]}>
                  <IconButton icon={section.icon} iconColor="#0878be" size={18} style={styles.sectionIconBtn} />
                </View>
                <PaperText style={[styles.sectionTitle, { color: colors.text }]}>{section.title}</PaperText>
              </View>

              {section.items.map((item, idx) => (
                <View key={item.label}>
                  {idx > 0 && <Divider style={[styles.itemDivider, { backgroundColor: colors.border }]} />}
                  <View style={styles.toggleRow}>
                    <View style={styles.toggleTextWrap}>
                      <PaperText style={[styles.toggleLabel, { color: colors.text }]}>{item.label}</PaperText>
                      <PaperText style={[styles.toggleDesc, { color: colors.textSecondary }]}>{item.desc}</PaperText>
                    </View>
                    <Switch
                      value={item.value}
                      onValueChange={item.onChange}
                      trackColor={{ false: '#e2e8f0', true: '#bfdbfe' }}
                      thumbColor={item.value ? '#0878be' : '#94a3b8'}
                    />
                  </View>
                </View>
              ))}
            </Card>
          ))}

          {/* Action Items */}
          <Card style={[styles.sectionCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]} mode="contained">
            <View style={styles.sectionTitleRow}>
              <View style={[styles.sectionIconBg, { backgroundColor: isDark ? 'rgba(239,68,68,0.15)' : '#fdf3f5' }]}>
                <IconButton icon="dots-grid" iconColor="#0878be" size={18} style={styles.sectionIconBtn} />
              </View>
              <PaperText style={[styles.sectionTitle, { color: colors.text }]}>More</PaperText>
            </View>
            {actionItems.map((item, idx) => (
              <View key={item.id}>
                {idx > 0 && <Divider style={[styles.itemDivider, { backgroundColor: colors.border }]} />}
                <TouchableOpacity
                  style={styles.actionRow}
                  activeOpacity={0.8}
                  onPress={() => Alert.alert(item.label, `${item.sub}`)}
                >
                  <View style={[styles.actionIconBg, { backgroundColor: item.color }]}>
                    <IconButton icon={item.icon} iconColor="#0878be" size={18} style={styles.sectionIconBtn} />
                  </View>
                  <View style={styles.actionTextWrap}>
                    <PaperText style={[styles.actionLabel, { color: colors.text }]}>{item.label}</PaperText>
                    <PaperText style={[styles.actionSub, { color: colors.textSecondary }]}>{item.sub}</PaperText>
                  </View>
                  <IconButton icon="chevron-right" iconColor={isDark ? '#475569' : '#b0c3d4'} size={18} style={styles.chevronBtn} />
                </TouchableOpacity>
              </View>
            ))}
          </Card>

          {/* Delete Account */}
          <TouchableOpacity
            style={[styles.deleteBtn, isDark && { backgroundColor: 'rgba(239,68,68,0.1)', borderColor: '#7f1d1d' }]}
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert(
                'Delete Account',
                'Are you sure you want to permanently delete your FirstMED account? This action cannot be undone.',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Delete', style: 'destructive', onPress: () => {} },
                ]
              )
            }
          >
            <IconButton icon="delete-outline" iconColor="#ef4444" size={20} style={styles.deleteIcon} />
            <PaperText style={styles.deleteText}>Delete My Account</PaperText>
          </TouchableOpacity>

          <PaperText style={styles.versionFooter}>FirstMED v2.4.1 • Made with ❤️ for your health</PaperText>

        </ScrollView>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6faff',
  },
  header: {
    backgroundColor: '#0878be',
    elevation: 0,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
    gap: 14,
  },

  // Section card
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e0edf8',
    shadowColor: '#0a192f',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    gap: 4,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  sectionIconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionIconBtn: {
    margin: 0,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0f172a',
  },
  itemDivider: {
    backgroundColor: '#f1f5f9',
    marginVertical: 6,
  },

  // Toggle row
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  toggleTextWrap: {
    flex: 1,
    paddingRight: 12,
  },
  toggleLabel: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0f172a',
  },
  toggleDesc: {
    fontSize: 11.5,
    color: '#64748b',
    fontWeight: '600',
    marginTop: 2,
  },

  // Action rows
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 10,
  },
  actionIconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionTextWrap: {
    flex: 1,
  },
  actionLabel: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0f172a',
  },
  actionSub: {
    fontSize: 11.5,
    color: '#64748b',
    fontWeight: '600',
    marginTop: 2,
  },
  chevronBtn: {
    margin: 0,
  },

  // Delete account
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff1f1',
    borderRadius: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#fecaca',
    marginTop: 4,
  },
  deleteIcon: {
    margin: 0,
    marginRight: -4,
  },
  deleteText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#ef4444',
  },

  // Footer
  versionFooter: {
    fontSize: 11,
    color: '#94a3b8',
    textAlign: 'center',
    fontWeight: '600',
    marginTop: 4,
  },
});
