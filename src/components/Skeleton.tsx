import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, DimensionValue, ScrollView } from 'react-native';

interface SkeletonProps {
  width?: DimensionValue;
  height?: DimensionValue;
  borderRadius?: number;
  style?: any;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 20,
  borderRadius = 4,
  style,
}) => {
  const pulseAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const pulse = Animated.sequence([
      Animated.timing(pulseAnim, {
        toValue: 0.8,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(pulseAnim, {
        toValue: 0.3,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]);

    Animated.loop(pulse).start();
  }, [pulseAnim]);

  return (
    <Animated.View
      style={[
        styles.skeleton,
        {
          width,
          height,
          borderRadius,
          opacity: pulseAnim,
        },
        style,
      ]}
    />
  );
};

export const HomeSkeleton: React.FC = () => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <View style={styles.container}>
        {/* Header Skeleton */}
        <View style={styles.headerRow}>
          <Skeleton width={160} height={32} borderRadius={16} />
          <View style={styles.row}>
            <Skeleton width={40} height={40} borderRadius={20} style={{ marginRight: 10 }} />
            <Skeleton width={40} height={40} borderRadius={20} />
          </View>
        </View>

        {/* Search Bar Skeleton */}
        <Skeleton width="100%" height={48} borderRadius={12} style={styles.marginV} />

        {/* Categories Tabs Skeleton */}
        <View style={[styles.row, styles.marginV]}>
          {[1, 2, 3, 4].map((i) => (
            <View key={i} style={styles.categoryItem}>
              <Skeleton width={55} height={55} borderRadius={28} />
              <Skeleton width={50} height={12} borderRadius={4} style={{ marginTop: 8 }} />
            </View>
          ))}
        </View>

        {/* Banner Skeleton */}
        <Skeleton width="100%" height={150} borderRadius={16} style={styles.marginV} />

        {/* Banner Indicator dots */}
        <View style={[styles.row, { justifyContent: 'center', marginBottom: 20 }]}>
          <Skeleton width={8} height={8} borderRadius={4} style={{ marginRight: 6 }} />
          <Skeleton width={8} height={8} borderRadius={4} style={{ marginRight: 6 }} />
          <Skeleton width={8} height={8} borderRadius={4} />
        </View>

        {/* Flash Delivery Section Header */}
        <View style={styles.sectionHeader}>
          <Skeleton width={180} height={20} borderRadius={4} />
          <Skeleton width={60} height={16} borderRadius={4} />
        </View>

        {/* Flash Delivery Grid (2x4 mock) */}
        <View style={styles.grid}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <View key={i} style={styles.gridItem}>
              <Skeleton width="100%" height={80} borderRadius={8} />
              <Skeleton width="80%" height={12} borderRadius={4} style={{ marginTop: 8 }} />
            </View>
          ))}
        </View>

        {/* Products Section Header */}
        <View style={styles.sectionHeader}>
          <Skeleton width={150} height={20} borderRadius={4} />
        </View>

        {/* Horizontal Products List */}
        <View style={[styles.row, styles.marginV]}>
          {[1, 2, 3].map((i) => (
            <View key={i} style={styles.productCard}>
              <Skeleton width="100%" height={100} borderRadius={8} />
              <Skeleton width="90%" height={14} borderRadius={4} style={{ marginTop: 10 }} />
              <Skeleton width="50%" height={10} borderRadius={4} style={{ marginTop: 6 }} />
              <View style={[styles.row, { justifyContent: 'space-between', marginTop: 12, alignItems: 'center' }]}>
                <Skeleton width={40} height={16} borderRadius={4} />
                <Skeleton width={60} height={28} borderRadius={6} />
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export const OTCSkeleton: React.FC = () => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.headerRow}>
          <Skeleton width={140} height={24} borderRadius={4} />
          <Skeleton width={40} height={40} borderRadius={20} />
        </View>

        {/* Search Bar */}
        <Skeleton width="100%" height={48} borderRadius={12} style={styles.marginV} />

        {/* Banner Slider */}
        <Skeleton width="100%" height={130} borderRadius={12} style={styles.marginV} />

        {/* Categories List (Horizontal pills) */}
        <View style={[styles.row, styles.marginV]}>
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} width={100} height={36} borderRadius={18} style={{ marginRight: 10 }} />
          ))}
        </View>

        {/* Section Title */}
        <Skeleton width={120} height={20} borderRadius={4} style={styles.marginV} />

        {/* Product Cards Grid */}
        <View style={styles.grid}>
          {[1, 2, 3, 4].map((i) => (
            <View key={i} style={styles.otcProductCard}>
              <Skeleton width="100%" height={110} borderRadius={8} />
              <Skeleton width="80%" height={14} borderRadius={4} style={{ marginTop: 10 }} />
              <Skeleton width="40%" height={10} borderRadius={4} style={{ marginTop: 6 }} />
              <View style={[styles.row, { justifyContent: 'space-between', marginTop: 12, alignItems: 'center' }]}>
                <Skeleton width={45} height={16} borderRadius={4} />
                <Skeleton width={70} height={32} borderRadius={6} />
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export const CategorySkeleton: React.FC = () => {
  return (
    <View style={styles.categoryMain}>
      {/* Left Sidebar Skeleton */}
      <View style={styles.categorySidebar}>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <View key={i} style={styles.categorySidebarItem}>
            <Skeleton width={32} height={32} borderRadius={16} />
            <Skeleton width={50} height={10} borderRadius={4} style={{ marginTop: 8 }} />
          </View>
        ))}
      </View>

      {/* Right Products Pane Skeleton */}
      <View style={styles.categoryProductsPane}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 12 }}>
          {/* Header Title */}
          <Skeleton width={130} height={16} borderRadius={4} style={{ marginBottom: 16 }} />

          {/* 2x3 Product Grid */}
          <View style={styles.categoryGrid}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <View key={i} style={styles.categoryProductCard}>
                <Skeleton width="100%" height={90} borderRadius={8} />
                <Skeleton width="90%" height={12} borderRadius={4} style={{ marginTop: 8 }} />
                <Skeleton width="60%" height={8} borderRadius={4} style={{ marginTop: 6 }} />
                <View style={[styles.row, { justifyContent: 'space-between', marginTop: 10, alignItems: 'center' }]}>
                  <Skeleton width={35} height={14} borderRadius={4} />
                  <Skeleton width={50} height={24} borderRadius={12} />
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: '#e1e9ee',
  },
  container: {
    padding: 16,
    flex: 1,
  },
  row: {
    flexDirection: 'row',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  marginV: {
    marginVertical: 12,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '23%',
    marginBottom: 16,
    alignItems: 'center',
  },
  productCard: {
    width: 130,
    marginRight: 16,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    borderRadius: 12,
    padding: 8,
  },
  otcProductCard: {
    width: '48%',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    borderRadius: 12,
    padding: 10,
  },
  // Category layout specific styles
  categoryMain: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#f8fafc',
  },
  categorySidebar: {
    width: '26%',
    backgroundColor: '#f1f5f9',
    borderRightWidth: 1,
    borderRightColor: '#e2e8f0',
    paddingTop: 10,
  },
  categorySidebarItem: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryProductsPane: {
    width: '74%',
    backgroundColor: '#f8fafc',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  categoryProductCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 8,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
});
