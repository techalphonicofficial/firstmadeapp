import React from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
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
} from 'react-native-paper';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0878be',
    secondary: '#f3d900',
  },
};

const mockNotifications = [
  {
    id: '1',
    title: 'Order Out for Delivery 🚚',
    desc: 'Your order #FM1024 has been picked up by the delivery agent and is on the way.',
    time: '20 mins ago',
    icon: 'truck-delivery-outline',
    color: '#eef8fc',
  },
  {
    id: '2',
    title: 'Prescription Verified successfully ✅',
    desc: 'Your uploaded prescription for Crocin and Paracetamol has been approved by our pharmacist.',
    time: '2 hours ago',
    icon: 'file-check-outline',
    color: '#eefcf5',
  },
  {
    id: '3',
    title: 'Special Offer: 30% OFF Health Kits 🎁',
    desc: 'Unlock extra discount on immunity boosting kits and wellness supplements. Valid today only.',
    time: '1 day ago',
    icon: 'sale',
    color: '#fff9e6',
  },
];

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  return (
    <PaperProvider theme={theme}>
      <View style={[styles.container, { paddingBottom: insets.bottom }]}>
        <Appbar.Header style={styles.header}>
          <Appbar.BackAction color="#ffffff" onPress={() => navigation.navigate('Home')} />
          <Appbar.Content title="Notifications" titleStyle={styles.headerTitle} />
        </Appbar.Header>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {mockNotifications.map((item) => (
            <Card key={item.id} style={styles.notiCard} mode="contained">
              <View style={styles.cardRow}>
                <View style={[styles.iconBg, { backgroundColor: item.color }]}>
                  <IconButton icon={item.icon} iconColor="#0878be" size={24} style={styles.iconBtn} />
                </View>
                <View style={styles.textContainer}>
                  <View style={styles.titleRow}>
                    <PaperText style={styles.titleText}>{item.title}</PaperText>
                    <PaperText style={styles.timeText}>{item.time}</PaperText>
                  </View>
                  <PaperText style={styles.descText}>{item.desc}</PaperText>
                </View>
              </View>
            </Card>
          ))}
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
    gap: 12,
  },
  notiCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#eef2f6',
    shadowColor: '#0a192f',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtn: {
    margin: 0,
  },
  textContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  titleText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0f172a',
    flex: 1,
    paddingRight: 6,
  },
  timeText: {
    fontSize: 10,
    color: '#94a3b8',
    fontWeight: '600',
  },
  descText: {
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 18,
    fontWeight: '600',
  },
});
