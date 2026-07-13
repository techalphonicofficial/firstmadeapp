import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCart } from '../../context/CartContext';
import {
  Appbar,
  Card,
  IconButton,
  MD3LightTheme as DefaultTheme,
  PaperProvider,
  Text as PaperText,
} from 'react-native-paper';

const { width } = Dimensions.get('window');

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0878be',
    secondary: '#f3d900',
  },
};

const menuItems = [
  { id: 'orders',   title: 'My Orders',         desc: 'Track, return or buy medicines again',        icon: 'package-variant-closed', color: '#e8f4fd', iconColor: '#0878be' },
  { id: 'address',  title: 'Manage Addresses',   desc: 'Save delivery locations for quick checkout',  icon: 'map-marker-outline',      color: '#edfbf3', iconColor: '#16a34a' },
  { id: 'rx',       title: 'My Prescriptions',   desc: 'View uploaded Doctor prescriptions',          icon: 'file-document-outline',   color: '#fef9e6', iconColor: '#d97706' },
  { id: 'records',  title: 'Health Records',     desc: 'Lab tests, medical reports and logs',         icon: 'clipboard-pulse-outline', color: '#f5f0ff', iconColor: '#7c3aed' },
  { id: 'payments', title: 'Payment Methods',    desc: 'Saved cards, wallets and UPI details',        icon: 'credit-card-outline',     color: '#fdf3f5', iconColor: '#e11d48' },
  { id: 'support',  title: 'Help & Support',     desc: '24/7 help desk, chat with pharmacist',       icon: 'headphones',              color: '#e8f4fd', iconColor: '#0878be' },
];

const stats = [
  { value: '12', label: 'Orders',     icon: 'shopping',      color: '#0878be', route: 'MyOrders' },
  { value: '2',  label: 'Addresses',  icon: 'map-marker',    color: '#16a34a', route: 'ManageAddress' },
  { value: '3',  label: 'Rx Scripts', icon: 'file-document', color: '#7c3aed', route: 'MyPrescriptions' },
];

import { useAppTheme } from '../../context/ThemeContext';

export default function AccountScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { setIsLoggedIn } = useCart();
  const { colors, isDark } = useAppTheme();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to log out from firstMED?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            setIsLoggedIn(false);
            navigation.replace('Login');
          },
        },
      ]
    );
  };

  return (
    <PaperProvider theme={theme}>
      <View style={[styles.container, { backgroundColor: isDark ? '#0d1b2a' : '#f0f6ff', paddingBottom: insets.bottom }]}>
        {/* Header */}
        <Appbar.Header style={[styles.header, isDark && { backgroundColor: '#0f172a' }]}>
          <Appbar.BackAction color="#ffffff" onPress={() => navigation.navigate('Home')} />
          <Appbar.Content title="My Account" titleStyle={styles.headerTitle} />
          <IconButton
            icon="cog-outline"
            iconColor="#ffffff"
            size={22}
            onPress={() => navigation.navigate('Settings')}
          />
        </Appbar.Header>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

          {/* ── Profile Header Card ── */}
          <View style={styles.profileHero}>
            {/* Subtle decorative circles */}
            <View style={styles.circle1} />
            <View style={styles.circle2} />

            <View style={styles.avatarWrapper}>
              <Image
                source={{ uri: 'https://img.icons8.com/fluency/96/user-female-circle.png' }}
                style={styles.avatarImage}
              />
              <TouchableOpacity style={styles.cameraBtn}>
                <IconButton icon="camera" iconColor="#0878be" size={12} style={{ margin: 0, padding: 0 }} />
              </TouchableOpacity>
            </View>

            <PaperText style={styles.profileName}>Swati Mishra</PaperText>
            <PaperText style={styles.profilePhone}>+91 6307234318</PaperText>
            <PaperText style={styles.profileEmail}>swati.mishra@example.com</PaperText>

            <TouchableOpacity style={styles.editProfileBtn} activeOpacity={0.85}>
              <IconButton icon="pencil-outline" iconColor="#0878be" size={14} style={{ margin: 0, marginRight: -4 }} />
              <PaperText style={styles.editProfileText}>Edit Profile</PaperText>
            </TouchableOpacity>
          </View>

          {/* ── Stats Row ── */}
          <View style={styles.statsRow}>
            {stats.map((stat, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.statCard, { borderTopColor: stat.color, borderTopWidth: 3 }]}
                activeOpacity={0.78}
                onPress={() => navigation.navigate(stat.route)}
              >
                <IconButton icon={stat.icon} iconColor={stat.color} size={20} style={{ margin: 0, marginBottom: -4 }} />
                <PaperText style={[styles.statVal, { color: stat.color }]}>{stat.value}</PaperText>
                <PaperText style={styles.statLbl}>{stat.label}</PaperText>
              </TouchableOpacity>
            ))}
          </View>

          {/* ── Menu Section Header ── */}
          <PaperText style={[styles.sectionTitle, { color: isDark ? '#94a3b8' : '#64748b' }]}>
            Quick Access
          </PaperText>

          {/* ── Menu Items ── */}
          <View style={styles.menuContainer}>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.menuRow, { backgroundColor: isDark ? '#1e293b' : '#ffffff', borderColor: isDark ? '#1e3a4a' : '#e8f0f7' }]}
                activeOpacity={0.75}
                onPress={() => {
                  if (item.id === 'orders') navigation.navigate('MyOrders');
                  else if (item.id === 'address') navigation.navigate('ManageAddress');
                  else if (item.id === 'rx') navigation.navigate('MyPrescriptions');
                  else if (item.id === 'records') navigation.navigate('HealthRecords');
                  else if (item.id === 'payments') navigation.navigate('PaymentMethods');
                  else if (item.id === 'support') navigation.navigate('HelpSupport');
                  else Alert.alert(item.title, `${item.title} section details`);
                }}
              >
                <View style={[styles.menuIconBg, { backgroundColor: isDark ? 'rgba(8,120,190,0.15)' : item.color }]}>
                  <IconButton icon={item.icon} iconColor={item.iconColor} size={22} style={{ margin: 0 }} />
                </View>
                <View style={styles.menuTextContainer}>
                  <PaperText style={[styles.menuItemTitle, { color: isDark ? '#e2e8f0' : '#1a2e40' }]}>
                    {item.title}
                  </PaperText>
                  <PaperText style={[styles.menuItemDesc, { color: isDark ? '#64748b' : '#8a97aa' }]}>
                    {item.desc}
                  </PaperText>
                </View>
                <View style={[styles.chevronWrap, { backgroundColor: isDark ? '#0f172a' : '#f0f6ff' }]}>
                  <IconButton icon="chevron-right" iconColor={isDark ? '#334155' : '#93c5e8'} size={16} style={{ margin: 0 }} />
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* ── Logout ── */}
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.85}>
            <IconButton icon="logout-variant" iconColor="#ef4444" size={20} style={{ margin: 0, marginRight: 4 }} />
            <PaperText style={styles.logoutText}>Logout Account</PaperText>
          </TouchableOpacity>

          {/* ── Footer ── */}
          <View style={styles.footerVersion}>
            <PaperText style={styles.versionText}>firstMED Wellness Tracker v1.0.0</PaperText>
            <PaperText style={styles.securedText}>🔒 Secured by firstMED security protocol</PaperText>
          </View>

        </ScrollView>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    paddingBottom: 40,
  },

  /* Profile Hero */
  profileHero: {
    backgroundColor: '#0878be',
    alignItems: 'center',
    paddingTop: 28,
    paddingBottom: 52,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
    shadowColor: '#0055a0',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  circle1: {
    position: 'absolute',
    top: -40,
    left: -40,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.07)',
  },
  circle2: {
    position: 'absolute',
    bottom: -30,
    right: -30,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 16,
  },
  avatarImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#cce9ff',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.55)',
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#0878be',
  },
  profileName: {
    fontSize: 20,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 0.3,
  },
  profilePhone: {
    fontSize: 13,
    color: '#c8e9ff',
    marginTop: 4,
    fontWeight: '700',
  },
  profileEmail: {
    fontSize: 11,
    color: '#9dd5ff',
    marginTop: 2,
  },
  editProfileBtn: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  editProfileText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#ffffff',
  },

  /* Stats */
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: -36,
    gap: 12,
    zIndex: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#dde9f5',
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  statVal: {
    fontSize: 18,
    fontWeight: '900',
  },
  statLbl: {
    fontSize: 9,
    color: '#7a8fa3',
    fontWeight: '700',
    marginTop: 2,
    textAlign: 'center',
  },

  /* Section title */
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 10,
  },

  /* Menu */
  menuContainer: {
    paddingHorizontal: 16,
    gap: 10,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#e8f0f7',
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  menuIconBg: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuTextContainer: {
    flex: 1,
    marginLeft: 14,
  },
  menuItemTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#1a2e40',
  },
  menuItemDesc: {
    fontSize: 10,
    color: '#8a97aa',
    marginTop: 2,
  },
  chevronWrap: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Logout */
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff5f5',
    borderWidth: 1,
    borderColor: '#fecaca',
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 20,
    paddingVertical: 10,
  },
  logoutText: {
    fontSize: 13,
    fontWeight: '900',
    color: '#ef4444',
  },

  /* Footer */
  footerVersion: {
    alignItems: 'center',
    marginTop: 28,
  },
  versionText: {
    fontSize: 10,
    color: '#8a97aa',
    fontWeight: 'bold',
  },
  securedText: {
    fontSize: 9,
    color: '#b0c3d4',
    marginTop: 4,
  },
});
