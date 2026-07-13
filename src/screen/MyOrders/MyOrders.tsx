import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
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

const getItemImage = (itemName: string) => {
  const lower = itemName.toLowerCase();
  if (lower.includes('crocin')) {
    return require('../../assest/images/fig0060_1_nov_23.webp');
  } else if (lower.includes('paracetamol')) {
    return require('../../assest/images/paracetamol_650mg.webp');
  } else if (lower.includes('himalaya') || lower.includes('face wash')) {
    return require('../../assest/images/HIM0493_1-JULY23_1.jpg');
  } else if (lower.includes('vitamin c') || lower.includes('chewable')) {
    return require('../../assest/images/ISO0009_1-AUG23_1.webp');
  } else if (lower.includes('diabetes') || lower.includes('bundle')) {
    return require('../../assest/images/health_monitors.jpg');
  }
  return require('../../assest/images/medicine_banner.png');
};

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0878be',
    secondary: '#f3d900',
  },
};

const mockOrders = [
  {
    id: 'FM1024',
    date: 'July 01, 2026',
    status: 'Out for Delivery',
    statusColor: '#d97706',
    items: ['Crocin Advance 500mg x 2', 'Paracetamol 650mg x 1'],
    total: '₹126',
    deliveryTime: 'Today by 6:00 PM',
  },
  {
    id: 'FM0982',
    date: 'June 20, 2026',
    status: 'Delivered',
    statusColor: '#16a34a',
    items: ['Himalaya Purifying Face Wash x 1', 'Vitamin C Chewable x 3'],
    total: '₹405',
    deliveryTime: 'Delivered on June 20',
  },
  {
    id: 'FM0811',
    date: 'May 15, 2026',
    status: 'Delivered',
    statusColor: '#16a34a',
    items: ['Diabetes Care Bundle x 1'],
    total: '₹999',
    deliveryTime: 'Delivered on May 15',
  },
];

export default function MyOrdersScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  return (
    <PaperProvider theme={theme}>
      <View style={styles.container}>
        <Appbar.Header style={styles.header}>
          <Appbar.BackAction color="#ffffff" onPress={() => navigation.navigate('Account')} />
          <Appbar.Content title="My Orders" titleStyle={styles.headerTitle} />
        </Appbar.Header>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {mockOrders.map((order) => (
            <Card key={order.id} style={styles.orderCard} mode="contained">
              {/* Top order metadata */}
              <View style={styles.cardHeader}>
                <View style={styles.headerLeft}>
                  <IconButton
                    icon="package-variant-closed"
                    iconColor="#0878be"
                    size={20}
                    style={styles.packageIcon}
                  />
                  <View>
                    <PaperText style={styles.orderIdText}>Order #{order.id}</PaperText>
                    <PaperText style={styles.orderDateText}>{order.date}</PaperText>
                  </View>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: order.statusColor + '15' }]}>
                  <PaperText style={[styles.statusText, { color: order.statusColor }]}>{order.status}</PaperText>
                </View>
              </View>

              <View style={styles.divider} />

              {/* Items List */}
              <View style={styles.itemsList}>
                {order.items.map((item, idx) => (
                  <View key={idx} style={styles.itemRow}>
                    <Image source={getItemImage(item)} style={styles.itemImage} />
                    <PaperText style={styles.itemText}>{item}</PaperText>
                  </View>
                ))}
              </View>

              <View style={styles.divider} />

              {/* Delivery ETA banner */}
              <View style={styles.etaContainer}>
                <IconButton icon="truck-delivery-outline" iconColor="#64748b" size={16} style={styles.etaIcon} />
                <PaperText style={styles.etaText}>
                  {order.status === 'Delivered' ? 'Delivered successfully' : `Arriving: ${order.deliveryTime}`}
                </PaperText>
              </View>

              <View style={styles.divider} />

              {/* Footer pricing and tracking action */}
              <View style={styles.cardFooter}>
                <View>
                  <PaperText style={styles.totalLabel}>Total Amount</PaperText>
                  <PaperText style={styles.totalValue}>{order.total}</PaperText>
                </View>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.detailsBtn}
                  onPress={() => navigation.navigate('TrackOrder', { orderId: order.id })}
                >
                  <PaperText style={styles.detailsBtnText}>Track Order</PaperText>
                  <IconButton icon="chevron-right" iconColor="#0878be" size={14} style={styles.btnChevron} />
                </TouchableOpacity>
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
    elevation: 4,
    shadowColor: '#073c5f',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
  },
  scrollContent: {
    padding: 16,
    gap: 16,
    paddingBottom: 90, // Clear the tab bar overlay height
  },
  orderCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0a192f',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1.5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  packageIcon: {
    margin: 0,
    backgroundColor: '#eef8fc',
  },
  orderIdText: {
    fontSize: 14.5,
    fontWeight: '900',
    color: '#0f172a',
  },
  orderDateText: {
    fontSize: 11.5,
    color: '#64748b',
    fontWeight: '600',
    marginTop: 1.5,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 12,
  },
  itemsList: {
    gap: 8,
    paddingLeft: 4,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  itemImage: {
    width: 32,
    height: 32,
    borderRadius: 6,
    resizeMode: 'contain',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  itemText: {
    flex: 1,
    fontSize: 13,
    color: '#334155',
    fontWeight: '700',
    lineHeight: 18,
  },
  etaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    paddingRight: 10,
  },
  etaIcon: {
    margin: 0,
  },
  etaText: {
    fontSize: 11.5,
    color: '#475569',
    fontWeight: '700',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 10.5,
    color: '#94a3b8',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0878be',
    marginTop: 2,
  },
  detailsBtn: {
    backgroundColor: '#eef8fc',
    paddingLeft: 14,
    paddingRight: 4,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d0e8f4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsBtnText: {
    color: '#0878be',
    fontSize: 12,
    fontWeight: '900',
  },
  btnChevron: {
    margin: 0,
  },
});
