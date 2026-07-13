import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Dimensions,
  Animated as RNAnimated,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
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

const { width } = Dimensions.get('window');

export default function TrackOrderScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const orderId = route.params?.orderId || 'FM1024';

  const [courierPosition] = useState(new RNAnimated.ValueXY({ x: width * 0.25, y: 140 }));
  const [pulseAnim] = useState(new RNAnimated.Value(1));

  useEffect(() => {
    // Pulsing animation for the courier marker
    RNAnimated.loop(
      RNAnimated.sequence([
        RNAnimated.timing(pulseAnim, {
          toValue: 1.4,
          duration: 1000,
          useNativeDriver: true,
        }),
        RNAnimated.timing(pulseAnim, {
          toValue: 1.0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Courier path movement simulation
    RNAnimated.sequence([
      RNAnimated.delay(1000),
      RNAnimated.timing(courierPosition, {
        toValue: { x: width * 0.45, y: 110 },
        duration: 4000,
        useNativeDriver: true,
      }),
      RNAnimated.timing(courierPosition, {
        toValue: { x: width * 0.62, y: 165 },
        duration: 5000,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <PaperProvider theme={theme}>
      <View style={[styles.container, { paddingBottom: insets.bottom }]}>
        <Appbar.Header style={styles.header}>
          <Appbar.BackAction color="#ffffff" onPress={() => navigation.navigate('MyOrders')} />
          <Appbar.Content title={`Track Order #${orderId}`} titleStyle={styles.headerTitle} />
        </Appbar.Header>

        {/* Map View Section */}
        <View style={styles.mapContainer}>
          {/* Simulated Map Background Elements */}
          <View style={[styles.mapRoad, styles.roadHorizontal1]} />
          <View style={[styles.mapRoad, styles.roadHorizontal2]} />
          <View style={[styles.mapRoad, styles.roadVertical1]} />
          <View style={[styles.mapRoad, styles.roadVertical2]} />
          
          {/* Blocks */}
          <View style={[styles.mapBlock, { top: 30, left: 30, width: width * 0.35, height: 80 }]} />
          <View style={[styles.mapBlock, { top: 30, right: 30, width: width * 0.35, height: 80 }]} />
          <View style={[styles.mapBlock, { bottom: 120, left: 30, width: width * 0.35, height: 90 }]} />
          <View style={[styles.mapBlock, { bottom: 120, right: 30, width: width * 0.35, height: 90 }]} />

          {/* Delivery Route Path */}
          <View style={[styles.routeSegment, { top: 140, left: width * 0.2, width: width * 0.5, height: 4, transform: [{ rotate: '-12deg' }] }]} />

          {/* Start Point (Store Pin) */}
          <View style={[styles.pinStore, { left: width * 0.15, top: 120 }]}>
            <IconButton icon="store" iconColor="#ffffff" size={16} style={styles.pinIcon} />
            <View style={styles.storeLabelBox}>
              <PaperText style={styles.storeLabelText}>FirstMED Pharmacy</PaperText>
            </View>
          </View>

          {/* Destination Point (Home Pin) */}
          <View style={[styles.pinHome, { right: width * 0.15, bottom: 100 }]}>
            <IconButton icon="home-map-marker" iconColor="#ffffff" size={18} style={styles.pinIcon} />
            <View style={styles.homeLabelBox}>
              <PaperText style={styles.homeLabelText}>Your Delivery Location</PaperText>
            </View>
          </View>

          {/* Animated Courier Pin */}
          <RNAnimated.View
            style={[
              styles.pinCourier,
              {
                transform: [
                  { translateX: courierPosition.x },
                  { translateY: courierPosition.y },
                ],
              },
            ]}
          >
            <RNAnimated.View style={[styles.pulseRing, { transform: [{ scale: pulseAnim }] }]} />
            <IconButton icon="bike" iconColor="#ffffff" size={16} style={styles.pinIcon} />
          </RNAnimated.View>
        </View>

        {/* Tracking Details Sheet */}
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.detailsSheet}>
          <Card style={styles.deliveryStatusCard} mode="contained">
            <View style={styles.courierRow}>
              <IconButton icon="account-circle" iconColor="#0878be" size={42} style={styles.courierAvatar} />
              <View style={styles.courierInfo}>
                <PaperText style={styles.courierName}>Suresh Kumar</PaperText>
                <PaperText style={styles.courierRating}>⭐ 4.9 • Your Delivery Partner</PaperText>
              </View>
              <View style={styles.actionButtons}>
                <IconButton icon="phone" iconColor="#ffffff" containerColor="#16a34a" size={20} onPress={() => {}} />
                <IconButton icon="message-text" iconColor="#ffffff" containerColor="#0878be" size={20} onPress={() => {}} />
              </View>
            </View>
          </Card>

          <Card style={styles.timelineCard} mode="contained">
            <PaperText style={styles.etaText}>Arriving in 12 mins</PaperText>
            <PaperText style={styles.subEtaText}>On time • Out for delivery stage</PaperText>

            <View style={styles.timeline}>
              <View style={styles.timelineItem}>
                <View style={[styles.timelineDot, styles.dotCompleted]} />
                <View style={[styles.timelineLine, styles.lineCompleted]} />
                <View style={styles.timelineContent}>
                  <PaperText style={styles.timelineTitle}>Order Packed</PaperText>
                  <PaperText style={styles.timelineDesc}>Pharmacist verified and items sealed</PaperText>
                </View>
              </View>

              <View style={styles.timelineItem}>
                <View style={[styles.timelineDot, styles.dotCompleted]} />
                <View style={styles.timelineLine, styles.lineActive} />
                <View style={styles.timelineContent}>
                  <PaperText style={styles.timelineTitle}>Out for Delivery</PaperText>
                  <PaperText style={styles.timelineDesc}>Courier partner Suresh Kumar is on the way</PaperText>
                </View>
              </View>

              <View style={[styles.timelineItem, { paddingBottom: 0 }]}>
                <View style={styles.timelineDot} />
                <View style={styles.timelineContent}>
                  <PaperText style={styles.timelineTitle}>Delivered</PaperText>
                  <PaperText style={styles.timelineDesc}>Courier reaches your door</PaperText>
                </View>
              </View>
            </View>
          </Card>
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
  mapContainer: {
    height: 300,
    backgroundColor: '#e2f0d9',
    position: 'relative',
    overflow: 'hidden',
    borderBottomWidth: 1,
    borderColor: '#cbd5e1',
  },
  mapRoad: {
    position: 'absolute',
    backgroundColor: '#ffffff',
  },
  roadHorizontal1: {
    top: 140,
    left: 0,
    right: 0,
    height: 24,
  },
  roadHorizontal2: {
    bottom: 80,
    left: 0,
    right: 0,
    height: 20,
  },
  roadVertical1: {
    left: width * 0.4,
    top: 0,
    bottom: 0,
    width: 24,
  },
  roadVertical2: {
    right: width * 0.25,
    top: 0,
    bottom: 0,
    width: 20,
  },
  mapBlock: {
    position: 'absolute',
    backgroundColor: '#c5e0b4',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#a9d08e',
  },
  routeSegment: {
    position: 'absolute',
    backgroundColor: '#0878be',
    zIndex: 1,
  },
  pinStore: {
    position: 'absolute',
    backgroundColor: '#1e3a8a',
    borderRadius: 20,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  pinHome: {
    position: 'absolute',
    backgroundColor: '#ef4444',
    borderRadius: 20,
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  pinCourier: {
    position: 'absolute',
    backgroundColor: '#1565c0',
    borderRadius: 18,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 3,
    marginLeft: -15,
    marginTop: -15,
  },
  pulseRing: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(21, 101, 192, 0.25)',
  },
  pinIcon: {
    margin: 0,
  },
  storeLabelBox: {
    position: 'absolute',
    top: -24,
    width: 120,
    left: -44,
    backgroundColor: '#1e3a8a',
    borderRadius: 4,
    paddingVertical: 2,
  },
  storeLabelText: {
    color: '#ffffff',
    fontSize: 8.5,
    fontWeight: '800',
    textAlign: 'center',
  },
  homeLabelBox: {
    position: 'absolute',
    bottom: -24,
    width: 120,
    left: -43,
    backgroundColor: '#ef4444',
    borderRadius: 4,
    paddingVertical: 2,
  },
  homeLabelText: {
    color: '#ffffff',
    fontSize: 8.5,
    fontWeight: '800',
    textAlign: 'center',
  },
  detailsSheet: {
    padding: 16,
    gap: 16,
  },
  deliveryStatusCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#eef2f6',
    shadowColor: '#0a192f',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  courierRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  courierAvatar: {
    margin: 0,
  },
  courierInfo: {
    flex: 1,
    marginLeft: 10,
  },
  courierName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
  },
  courierRating: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '600',
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 6,
  },
  timelineCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#eef2f6',
    shadowColor: '#0a192f',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  etaText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0878be',
  },
  subEtaText: {
    fontSize: 12,
    color: '#16a34a',
    fontWeight: '700',
    marginTop: 2,
    marginBottom: 20,
  },
  timeline: {
    paddingLeft: 4,
  },
  timelineItem: {
    flexDirection: 'row',
    position: 'relative',
    paddingBottom: 24,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#cbd5e1',
    zIndex: 2,
  },
  dotCompleted: {
    backgroundColor: '#0878be',
  },
  timelineLine: {
    position: 'absolute',
    left: 5,
    top: 12,
    bottom: 0,
    width: 2,
    backgroundColor: '#cbd5e1',
    zIndex: 1,
  },
  lineCompleted: {
    backgroundColor: '#0878be',
  },
  lineActive: {
    backgroundColor: '#0878be',
  },
  timelineContent: {
    marginLeft: 14,
    flex: 1,
    top: -3,
  },
  timelineTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0f172a',
  },
  timelineDesc: {
    fontSize: 11.5,
    color: '#64748b',
    fontWeight: '600',
    marginTop: 2,
  },
});
