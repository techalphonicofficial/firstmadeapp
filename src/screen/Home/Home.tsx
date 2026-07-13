import React, { ReactNode, useEffect, useState, useRef, useMemo } from 'react';
import {
  Image,
  ScrollView,
  Dimensions,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
  useWindowDimensions,
  Modal,
  Animated as RNAnimated,
  StatusBar,
  ImageBackground,
} from 'react-native';
import {
  IconButton,
  PaperProvider,
  MD3LightTheme as DefaultTheme,
} from 'react-native-paper';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
  SharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../../context/CartContext';
import { useAppTheme } from '../../context/ThemeContext';
import Geolocation from '@react-native-community/geolocation';
import { HomeSkeleton } from '../../components/Skeleton';

const MEDICINE_BANNER_IMAGE = require('../../assest/images/medicine_banner.png');

const homeCategories = [
  { id: 'All', label: 'All', image: require('../../assest/images/images.jpg') },
  { id: 'Medicine', label: 'Pharmacy', image: require('../../assest/images/fig0060_1_nov_23.webp') },
  { id: 'Generic', label: 'Generic Meds', image: require('../../assest/images/APT0077_1-JULY23_1.webp') },
  { id: 'Vitamin', label: 'Vitamin Store', image: require('../../assest/images/vitamins_minerals.jpg') },
];

// Website theme colors
const BRAND_BLUE = '#0878be';       // primary deep blue (website CTA)
const BRAND_YELLOW = '#c8f135';     // accent yellow-green (website buttons)

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: BRAND_BLUE,
    secondary: BRAND_YELLOW,
  },
};

const deliveryInFlashCategories = [
  { title: 'Vitamins & Supplements', image: require('../../assest/images/vitamins_minerals.jpg'), category: 'otc' },
  { title: 'Homeopathic Medicine', image: require('../../assest/images/fig0060_1_nov_23.webp'), category: 'otc' },
  { title: 'Monitoring Devices', image: require('../../assest/images/health_monitors.jpg'), category: 'otc' },
  { title: 'Protein Supplements', image: require('../../assest/images/protein_supplements_1.jpg'), category: 'otc', badge: 'Best Seller', badgeColor: '#e0533c' },
  { title: 'Sexual Wellness', image: require('../../assest/images/medicine_banner.png'), category: 'otc' },
  { title: 'Ayurvedic Wellness', image: require('../../assest/images/person-practicing-yoga-mental-body-wellness_74855-20679.jpg'), category: 'otc' },
  { title: 'Food & Nutrition', image: require('../../assest/images/APT0077_1-JULY23_1.webp'), category: 'otc' },
  { title: 'Pet Care', image: require('../../assest/images/images.jpg'), category: 'otc', badge: 'New', badgeColor: '#db2777' },
  { title: 'Skin Care', image: require('../../assest/images/skincare_haircare.jpg'), category: 'personal_care' },
  { title: 'Men Care', image: require('../../assest/images/APT0077_1-JULY23_1.webp'), category: 'personal_care' },
  { title: 'Women Care', image: require('../../assest/images/vitamins_minerals.jpg'), category: 'personal_care' },
  { title: 'Elderly Care', image: require('../../assest/images/health_monitors.jpg'), category: 'otc' },
  { title: 'Pain Relief', image: require('../../assest/images/fig0060_1_nov_23.webp'), category: 'otc' },
  { title: 'Supports & Braces', image: require('../../assest/images/health_monitors.jpg'), category: 'otc' },
  { title: 'Gut Care', image: require('../../assest/images/APT0077_1-JULY23_1.webp'), category: 'otc', badge: 'Trending', badgeColor: '#e0533c' },
  { title: 'Clean Environment', image: require('../../assest/images/skincare_haircare.jpg'), category: 'otc', badge: 'Must Have', badgeColor: '#e0533c' },
];

const otcProducts = [
  {
    title: 'Crocin Advance 500mg',
    meta: '15 Tablets',
    price: '₹48',
    color: '#eef8fc',
    image: require('../../assest/images/img1.jpg'),
  },
  {
    title: 'Amoxicillin 500mg',
    meta: '10 Tablets',
    price: '₹129',
    color: '#fff9e6',
    image: require('../../assest/images/img2.jpg'),
  },
  {
    title: 'Paracetamol 650mg',
    meta: '15 Tablets',
    price: '₹30',
    color: '#eefcf5',
    image: require('../../assest/images/img3.jpg'),
  },
  {
    title: 'Apetamin Liquid Syrup',
    meta: '200ml Bottle',
    price: '₹140',
    color: '#f0f7ff',
    image: require('../../assest/images/img4.jpg'),
  },
  {
    title: 'Sebamed Clear Face Gel',
    meta: '50ml Tube',
    price: '₹460',
    color: '#f5f0fa',
    image: require('../../assest/images/img5.jpg'),
  },
  {
    title: 'Isopure Protein Whey',
    meta: '1kg Jar',
    price: '₹2800',
    color: '#fff9e6',
    image: require('../../assest/images/img6.jpg'),
  },
];

const selfCareProducts = [
  {
    title: 'Himalaya Purifying Face Wash',
    meta: '150ml',
    price: '₹180',
    color: '#eef8fc',
    image: require('../../assest/images/img7.jpg'),
  },
  {
    title: 'Dettol Liquid Handwash',
    meta: '200ml',
    price: '₹99',
    color: '#f5f0fa',
    image: require('../../assest/images/img8.jpg'),
  },
  {
    title: 'Nivea Soft Cream',
    meta: '100ml',
    price: '₹240',
    color: '#eefcf5',
    image: require('../../assest/images/img9.jpg'),
  },
  {
    title: 'Aveeno Daily Moisturizer',
    meta: '200ml Bottle',
    price: '₹380',
    color: '#eef8fc',
    image: require('../../assest/images/img1.jpg'),
  },
  {
    title: 'CeraVe Moisturizing Lotion',
    meta: '236ml Bottle',
    price: '₹490',
    color: '#fdf3f5',
    image: require('../../assest/images/img2.jpg'),
  },
  {
    title: 'Gentle Care Cleanser',
    meta: '150ml',
    price: '₹190',
    color: '#fff9e6',
    image: require('../../assest/images/img3.jpg'),
  },
];

const brandLogos = [
  { id: '1', name: 'Dr. Morepen', image: require('../../assest/images/brand1.jpg'), scale: 1.85 },
  { id: '2', name: 'Shelcal', image: require('../../assest/images/brand2.jpg'), scale: 1.85 },
  { id: '3', name: 'PentaSure', image: require('../../assest/images/brand3.jpg'), scale: 1.85 },
  { id: '4', name: 'Organic India', image: require('../../assest/images/brand4.jpg'), scale: 1.85 },
  { id: '5', name: 'Dabur', image: require('../../assest/images/Dabur_new.webp'), scale: 1.05 },
  { id: '6', name: 'GoodCare', image: require('../../assest/images/brand1.jpg'), scale: 1.85 },
  { id: '7', name: 'Omron', image: require('../../assest/images/brand2.jpg'), scale: 1.85 },
  { id: '8', name: 'Tejasya', image: require('../../assest/images/brand3.jpg'), scale: 1.85 },
  { id: '9', name: 'Tata 1mg', image: require('../../assest/images/brand4.jpg'), scale: 1.85 },
];

const bundles = [
  {
    offer: '15% OFF',
    title: 'Diabetes Care Bundle',
    tags: ['Glucometer', 'Test Strips x50', 'Alcohol Swabs'],
    price: '₹999',
    mrp: '₹1200',
    save: 'Save ₹201',
    color: '#fff9e6',
    image: require('../../assest/images/health_monitors.jpg'),
    bgImage: require('../../assest/images/banner1.jpg'),
  },
  {
    offer: '20% OFF',
    title: 'Immunity Booster Kit',
    tags: ['Vitamin C', 'Zincovit', 'Giloy Juice'],
    price: '₹450',
    mrp: '₹560',
    save: 'Save ₹110',
    color: '#eefcf5',
    image: require('../../assest/images/vitamins_minerals.jpg'),
    bgImage: require('../../assest/images/banner2.jpg'),
  },
];

const immunityProducts = [
  {
    title: 'Vitamin C Chewable',
    meta: '30 Tablets',
    price: '₹75',
    color: '#eefcf5',
    image: require('../../assest/images/img4.jpg'),
  },
  {
    title: 'Zincovit Tablets',
    meta: '15 Tablets',
    price: '₹110',
    color: '#fff9e6',
    image: require('../../assest/images/img5.jpg'),
  },
  {
    title: 'Immunity Booster Capsule',
    meta: '60 capsules',
    price: '₹320',
    color: '#eef8fc',
    image: require('../../assest/images/img6.jpg'),
  },
  {
    title: 'Whey Diet Supplement',
    meta: '500g Pack',
    price: '₹990',
    color: '#fdf3f5',
    image: require('../../assest/images/img7.jpg'),
  },
];

const petProducts = [
  {
    title: 'Dog Flea Shampoo',
    meta: '200ml',
    price: '₹350',
    color: '#fdf3f5',
    image: require('../../assest/images/img8.jpg'),
  },
  {
    title: 'Pet Multivitamin',
    meta: '30 Tablets',
    price: '₹290',
    color: '#eef8fc',
    image: require('../../assest/images/img9.jpg'),
  },
  {
    title: 'Nestle Baby Nutrition Nan',
    meta: '400g Pack',
    price: '₹410',
    color: '#fff9e6',
    image: require('../../assest/images/img4.jpg'),
  },
  {
    title: 'Sebamed Cleanser Pack',
    meta: '100ml Bottle',
    price: '₹220',
    color: '#f5f0fa',
    image: require('../../assest/images/img5.jpg'),
  },
];

const drawerItems = [
  { label: 'Health Resource Center', icon: 'apps', color: '#4f46e5' },
  { label: 'Hair Care', icon: 'spa', color: '#ec4899' },
  { label: 'Fitness & Health', icon: 'dumbbell', color: '#3b82f6' },
  { label: 'Sexual Wellness', icon: 'heart', color: '#ef4444' },
  { label: 'Homeopathy', icon: 'leaf', color: '#10b981' },
  { label: 'Vitamins & Nutrition', icon: 'pill', color: '#8b5cf6' },
  { label: 'Supports & Braces', icon: 'bandage', color: '#06b6d4' },
  { label: 'Immunity Boosters', icon: 'shield-check', color: '#16a34a' },
  { label: 'Pet Care', icon: 'paw', color: '#b45309' },
];

interface SharedAnimationProps {
  animationIndex: number;
  introProgress: SharedValue<number>;
  screenHeight: number;
  scrollY: SharedValue<number>;
}

const AnimatedCard = React.memo(function AnimatedCard({
  children,
  style,
  introProgress,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  animationIndex?: number;
  introProgress?: SharedValue<number>;
  screenHeight?: number;
  scrollY?: SharedValue<number>;
}) {
  const animatedStyle = useAnimatedStyle(() => {
    if (!introProgress) return {};
    const translateY = (1 - introProgress.value) * 30;
    const opacity = introProgress.value;
    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  return (
    <Animated.View style={[style, animatedStyle]}>
      {children}
    </Animated.View>
  );
});

const AnimatedProductSection = React.memo(function AnimatedProductSection({ children }: { children: ReactNode; introProgress?: any }) {
  return <View style={styles.sectionContainer}>{children}</View>;
});

const FakeLinearGradient = ({ children, style }: { children: ReactNode, style: any }) => {
  const steps = 60;
  return (
    <View style={[style, { position: 'relative', overflow: 'hidden' }]}>
      {Array.from({ length: steps }).map((_, i) => {
        const topPercent = (i / steps) * 100;
        const heightPercent = 100 / steps;

        // Blend from #0878be (RGB: 8, 120, 190) to #e0f2fe (RGB: 224, 242, 254)
        const ratio = i / (steps - 1);
        const r = Math.round(8 + (224 - 8) * ratio);
        const g = Math.round(120 + (242 - 120) * ratio);
        const b = Math.round(190 + (254 - 190) * ratio);

        return (
          <View
            key={i}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: `${topPercent}%`,
              height: `${heightPercent}%`,
              backgroundColor: `rgb(${r}, ${g}, ${b})`,
              zIndex: -1,
            }}
          />
        );
      })}
      {children}
    </View>
  );
};

// Typings for casting style helper
type ImageStyleCast = any;

const SectionHeader = React.memo(function SectionHeader({ title, action, onPress }: { title: string; action?: string; onPress?: () => void }) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionTitleRow}>
        <View style={styles.sectionAccent} />
        <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
      </View>
      {action && (
        <TouchableOpacity onPress={onPress} style={styles.sectionActionBtn} activeOpacity={0.8}>
          <Text style={styles.sectionAction}>{action}</Text>
          <IconButton
            icon="chevron-right"
            iconColor={BRAND_BLUE}
            size={16}
            style={styles.sectionActionIcon}
            pointerEvents="none"
          />
        </TouchableOpacity>
      )}
    </View>
  );
});

const FastPathCard = React.memo(function FastPathCard({
  item,
  animationIndex,
  introProgress,
  screenHeight,
  scrollY,
}: {
  item: any;
} & SharedAnimationProps) {
  const navigation = useNavigation<any>();
  const { colors } = useAppTheme();

  return (
    <AnimatedCard
      animationIndex={animationIndex}
      introProgress={introProgress}
      screenHeight={screenHeight}
      scrollY={scrollY}
      style={[styles.fastCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]}
    >
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => {
          navigation.navigate('OTC', { category: item.category });
        }}
        style={styles.fastCardTouch}
      >
        <View style={[styles.fastImageWrap, { backgroundColor: item.accent || '#f8fafc' }]}>
          <Image source={item.image} style={styles.fastCardImage} resizeMode="contain" />
        </View>
        <View style={[styles.fastTextContainer, { backgroundColor: item.accent || '#f8fafc' }]}>
          <Text style={[styles.fastTitle, { color: colors.text }]} numberOfLines={1}>{item.title}</Text>
          <Text style={[styles.fastSubtitle, { color: colors.textSecondary }]} numberOfLines={2}>{item.subtitle}</Text>
        </View>
      </TouchableOpacity>
    </AnimatedCard>
  );
});

const PrescriptionPanel = React.memo(function PrescriptionPanel({
  animationIndex,
  introProgress,
}: {
  animationIndex?: number;
  introProgress?: any;
  screenHeight?: number;
  scrollY?: any;
}) {
  const navigation = useNavigation<any>();
  return (
    <AnimatedCard animationIndex={animationIndex} introProgress={introProgress} style={styles.rxPanel}>
      <View style={styles.lockBadgeRow}>
        <View style={styles.lockIconWrap}>
          <IconButton icon="shield-lock" iconColor="#0878be" size={14} style={styles.lockBadgeIcon} />
        </View>
        <Text style={styles.lockPill}>PRESCRIPTION SAFETY LOCK</Text>
      </View>

      <Text style={styles.rxTitle}>Rx medicines, locked & safe</Text>
      <Text style={styles.rxSubtitle}>
        Pharmacist verifies before restricted products unlock.
      </Text>

      <View style={styles.rxStatsRow}>
        <View style={styles.rxStatChip}>
          <Text style={styles.rxStatValue}>90 min</Text>
          <Text style={styles.rxStatLabel}>Fast delivery</Text>
        </View>
        <View style={styles.rxStatChip}>
          <Text style={styles.rxStatValue}>Rx Safe</Text>
          <Text style={styles.rxStatLabel}>Verified lock</Text>
        </View>
      </View>

      <View style={styles.rxActions}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.uploadButton}
          onPress={() => navigation.navigate('Rx')}
        >
          <IconButton
            icon="file-upload-outline"
            iconColor="#0d1b2a"
            size={16}
            style={styles.ctaIcon}
            pointerEvents="none"
          />
          <Text style={styles.uploadButtonText}>Upload Rx</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.otcButton}
          onPress={() => navigation.navigate('OTC', { category: 'prescription' })}
        >
          <IconButton
            icon="pill"
            iconColor="#ffffff"
            size={16}
            style={styles.ctaIcon}
            pointerEvents="none"
          />
          <Text style={styles.otcButtonText}>Shop OTC</Text>
        </TouchableOpacity>
      </View>
    </AnimatedCard>
  );
});

const ProductCard = React.memo(function ProductCard({
  product,
  compact = false,
  animationIndex,
  introProgress,
  screenHeight,
  scrollY,
  onAddToCart,
  onIncrement,
  onDecrement,
  qty = 0,
  onOpenDetails,
  isLiked = false,
  onToggleLike,
}: {
  product: any;
  compact?: boolean;
  onAddToCart: (e: any) => void;
  onIncrement: () => void;
  onDecrement: () => void;
  qty?: number;
  onOpenDetails: () => void;
  isLiked?: boolean;
  onToggleLike?: () => void;
} & SharedAnimationProps) {
  const { colors } = useAppTheme();
  const priceVal = parseFloat(product.price.replace('₹', '')) || 50;
  const mrpVal = Math.round(priceVal * 1.25);
  const mockMrp = `₹${mrpVal}`;
  const discountPercent = Math.round(((mrpVal - priceVal) / mrpVal) * 100);

  return (
    <AnimatedCard
      animationIndex={animationIndex}
      introProgress={introProgress}
      screenHeight={screenHeight}
      scrollY={scrollY}
      style={[
        styles.productCard,
        compact && styles.compactProduct,
      ]}
    >
      {/* Image area with badge & wishlist */}
      <View style={[styles.productArt, !compact && styles.gridProductArt, { backgroundColor: '#ffffff' }]}>
        {/* Wishlist - top right */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onToggleLike}
          style={styles.wishlistBtn}
        >
          <IconButton
            icon={isLiked ? 'heart' : 'heart-outline'}
            iconColor={isLiked ? '#ef4444' : '#94a3b8'}
            size={14}
            style={styles.wishlistIcon}
          />
        </TouchableOpacity>
        {/* Product image */}
        <TouchableOpacity activeOpacity={0.9} onPress={onOpenDetails}>
          <Image
            source={product.image ? (typeof product.image === 'string' ? { uri: product.image } : product.image) : MEDICINE_BANNER_IMAGE}
            style={[styles.productCardImage, !compact && styles.gridProductCardImage]}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Text info */}
      <TouchableOpacity activeOpacity={0.9} onPress={onOpenDetails} style={styles.productInfoTap}>
        <Text style={[styles.productTitle, { color: colors.text }]} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={[styles.productMeta, { color: colors.textSecondary }]} numberOfLines={1}>
          {product.meta}
        </Text>
      </TouchableOpacity>

      {/* Price + ADD/Stepper */}
      <View style={styles.productBottom}>
        <TouchableOpacity activeOpacity={0.9} onPress={onOpenDetails} style={styles.priceContainer}>
          <View style={styles.productPriceRow}>
            <Text style={styles.productPrice}>{product.price}</Text>
            <Text style={styles.productOriginalPrice}>{mockMrp}</Text>
          </View>
          <Text style={styles.productDiscountText}>{discountPercent}% off</Text>
        </TouchableOpacity>
        {qty > 0 ? (
          <View style={[styles.pillStepper, { borderColor: colors.primary }]}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={[styles.pillBtn, { backgroundColor: colors.primary }]}
              onPress={onDecrement}
            >
              <Text style={styles.pillBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={[styles.pillQtyText, { color: colors.primary }]}>{qty}</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              style={[styles.pillBtn, { backgroundColor: colors.primary }]}
              onPress={onIncrement}
            >
              <Text style={styles.pillBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.addButton, { borderColor: colors.primary }]}
            onPress={onAddToCart}
          >
            <Text style={[styles.addButtonText, { color: colors.primary }]}>ADD</Text>
          </TouchableOpacity>
        )}
      </View>
    </AnimatedCard>
  );
});

const BundleCard = React.memo(function BundleCard({
  bundle,
  animationIndex,
  introProgress,
  screenHeight,
  scrollY,
  onAddToCart,
  onOpenDetails,
}: {
  bundle: any;
  onAddToCart: (e: any) => void;
  onOpenDetails: () => void;
} & SharedAnimationProps) {
  return (
    <AnimatedCard
      animationIndex={animationIndex}
      introProgress={introProgress}
      screenHeight={screenHeight}
      scrollY={scrollY}
      style={[styles.bundleCard, { backgroundColor: bundle.color, padding: 0, overflow: 'hidden' }]}
    >
      <ImageBackground
        source={bundle.bgImage}
        style={{ padding: 16 }}
        imageStyle={{ opacity: 0.18 }}
        resizeMode="cover"
      >
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={onOpenDetails}
          style={styles.bundleLayout}
        >
        <View style={styles.bundleLeft}>
          <View style={styles.bundleOfferRow}>
            <Text style={styles.offerPill}>{bundle.offer}</Text>
          </View>
          <Text style={styles.bundleTitle} numberOfLines={2}>
            {bundle.title}
          </Text>
          <View style={styles.tagRow}>
            {bundle.tags.map((tag: string) => (
              <Text key={tag} style={styles.tagPill}>
                {tag}
              </Text>
            ))}
          </View>
          <View style={styles.priceRow}>
            <View style={styles.priceContainerBundle}>
              <Text style={styles.bundlePrice}>{bundle.price}</Text>
              <Text style={styles.bundleMrp}>{bundle.mrp}</Text>
            </View>
          </View>
          <Text style={styles.savePill}>{bundle.save}</Text>
        </View>

        <View style={styles.bundleRight}>
          <View style={styles.bundleImageWrap}>
            <Image
              source={bundle.image ? (typeof bundle.image === 'string' ? { uri: bundle.image } : bundle.image) : MEDICINE_BANNER_IMAGE}
              style={styles.bundleImage}
              resizeMode="contain"
            />
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.bundleAddButton}
            onPress={onAddToCart}
          >
            <Text style={styles.bundleAddText}>ADD</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
      </ImageBackground>
    </AnimatedCard>
  );
});

function HomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { width, height } = useWindowDimensions();
  const horizontalPadding = width < 360 ? 16 : 22;
  const productIntro = useSharedValue(0);
  const scrollY = useSharedValue(0);

  const { addToCart, totalItems, wishlist, toggleWishlist, updateQuantity, removeFromCart } = useCart();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const slideAnim = useRef(new RNAnimated.Value(-300)).current;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Header & Tab layout states
  const [currentLocation, setCurrentLocation] = useState({ city: 'Delhi', pincode: '110001' });
  const [loadingLocation, setLoadingLocation] = useState(true);

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        setLoadingLocation(true);
        Geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            try {
              const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
              const data = await res.json();
              if (data.address) {
                const city = data.address.city || data.address.town || data.address.village || 'Detected Location';
                const pincode = data.address.postcode || '';
                setCurrentLocation({ city, pincode });
                setLoadingLocation(false);
              } else {
                fetchIPLocation();
              }
            } catch (err) {
              console.log('Reverse geocoding failed:', err);
              fetchIPLocation();
            }
          },
          (error) => {
            console.log('Geolocation library error:', error);
            fetchIPLocation();
          },
          { enableHighAccuracy: false, timeout: 5000, maximumAge: 10000 }
        );
      } catch (err) {
        console.log('Geolocation setup error:', err);
        fetchIPLocation();
      }
    };

    const fetchIPLocation = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        if (data.city && data.postal) {
          setCurrentLocation({ city: data.city, pincode: data.postal });
        }
      } catch (error) {
        console.log('IP Location fetch failed:', error);
      } finally {
        setLoadingLocation(false);
      }
    };

    fetchLocation();
  }, []);

  const [activeTab, setActiveTab] = useState('All');
  const [activeSlide, setActiveSlide] = useState(0);
  const bannerScrollRef = useRef<ScrollView>(null);
  useEffect(() => {
    const timer = setInterval(() => {
      const nextSlide = (activeSlide + 1) % 2;
      bannerScrollRef.current?.scrollTo({
        x: nextSlide * width,
        animated: true,
      });
      setActiveSlide(nextSlide);
    }, 3000);
    return () => clearInterval(timer);
  }, [activeSlide]);

  // Product quantity state for stepper
  const [productQty, setProductQty] = useState<{ [id: string]: number }>({});

  // Recommended Quantity popup state
  const [recQtyPopup, setRecQtyPopup] = useState(false);
  const [pendingProduct, setPendingProduct] = useState<any>(null);

  const getProductQty = (product: any): number => {
    const id = String(product.id || product.title);
    return productQty[id] || 0;
  };

  const handleHomeAddToCart = (product: any) => {
    // Show recommended quantity popup first
    setPendingProduct(product);
    setRecQtyPopup(true);
  };

  const confirmAddToCart = (qty: number) => {
    if (!pendingProduct) return;
    const id = String(pendingProduct.id || pendingProduct.title);
    for (let i = 0; i < qty; i++) {
      addToCart(pendingProduct);
    }
    setProductQty(prev => ({ ...prev, [id]: qty }));
    setRecQtyPopup(false);
    setPendingProduct(null);
  };

  const handleHomeIncrement = (product: any) => {
    const id = String(product.id || product.title);
    const newQty = (productQty[id] || 1) + 1;
    setProductQty(prev => ({ ...prev, [id]: newQty }));
    updateQuantity(id, newQty);
  };

  const handleHomeDecrement = (product: any) => {
    const id = String(product.id || product.title);
    const newQty = (productQty[id] || 1) - 1;
    if (newQty <= 0) {
      setProductQty(prev => { const next = { ...prev }; delete next[id]; return next; });
      removeFromCart(id);
    } else {
      setProductQty(prev => ({ ...prev, [id]: newQty }));
      updateQuantity(id, newQty);
    }
  };

  const isProductLiked = React.useCallback((product: any) => {
    return wishlist.some((item: any) => String(item.id || item.title) === String(product.id || product.title));
  }, [wishlist]);

  const bannerSlides = useMemo(() => [
    { type: 'medicine' },
    { type: 'cream' },
    { type: 'medicine2' },
    { type: 'cream2' },
    { type: 'medicine3' },
    { type: 'cream3' },
    { type: 'medicine4' },
    { type: 'cream4' },
  ], []);

  // Animation values for flying cart image
  const [flyingImage, setFlyingImage] = useState<any>(null);
  const flyX = useRef(new RNAnimated.Value(0)).current;
  const flyY = useRef(new RNAnimated.Value(0)).current;
  const flyScale = useRef(new RNAnimated.Value(1)).current;
  const flyOpacity = useRef(new RNAnimated.Value(1)).current;

  useEffect(() => {
    productIntro.value = withDelay(
      80,
      withTiming(1, {
        duration: 1000,
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      })
    );
  }, [productIntro]);

  const toggleDrawer = React.useCallback((open: boolean) => {
    if (open) {
      setIsDrawerOpen(true);
      RNAnimated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      RNAnimated.timing(slideAnim, {
        toValue: -300,
        duration: 250,
        useNativeDriver: true,
      }).start(() => setIsDrawerOpen(false));
    }
  }, [slideAnim]);

  const handleAddWithAnimation = React.useCallback((product: any, event: any) => {
    // Get click location
    const startX = event.nativeEvent.pageX || (width / 2);
    const startY = event.nativeEvent.pageY || (height / 2);

    // Initial positions (centered on touch for 80x80 image)
    flyX.setValue(startX - 40);
    flyY.setValue(startY - 40);
    flyScale.setValue(1);
    flyOpacity.setValue(1);

    setFlyingImage(product.image ? (typeof product.image === 'string' ? { uri: product.image } : product.image) : MEDICINE_BANNER_IMAGE);

    // Cart target position in header
    const endX = width - 42;
    const endY = insets.top + 12;

    RNAnimated.parallel([
      RNAnimated.timing(flyX, {
        toValue: endX,
        duration: 1200,
        useNativeDriver: true,
      }),
      RNAnimated.timing(flyY, {
        toValue: endY,
        duration: 1200,
        useNativeDriver: true,
      }),
      RNAnimated.timing(flyScale, {
        toValue: 0.35,
        duration: 1200,
        useNativeDriver: true,
      }),
      RNAnimated.timing(flyOpacity, {
        toValue: 0.5,
        duration: 1200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      addToCart(product);
      setFlyingImage(null);
    });
  }, [width, height, insets.top, addToCart]);

  const { colors, isDark } = useAppTheme();

  if (loading) {
    return (
      <PaperProvider theme={theme}>
        <View style={[styles.screen, { backgroundColor: colors.background, paddingTop: insets.top }]}>
          <StatusBar barStyle="light-content" backgroundColor="#0878be" />
          <HomeSkeleton />
        </View>
      </PaperProvider>
    );
  }

  return (
    <PaperProvider theme={theme}>
      <View style={[styles.screen, { backgroundColor: colors.background }]}>
        <StatusBar barStyle="light-content" backgroundColor="#0878be" />
        {/* Flying animated image overlay */}
        {flyingImage && (
          <RNAnimated.Image
            source={flyingImage}
            style={[
              styles.flyingImage,
              {
                transform: [
                  { translateX: flyX },
                  { translateY: flyY },
                  { scale: flyScale },
                ],
                opacity: flyOpacity,
              },
            ]}
          />
        )}

        <Modal
          transparent
          visible={isDrawerOpen}
          onRequestClose={() => toggleDrawer(false)}
          animationType="none"
        >
          <View style={styles.drawerOverlay}>
            <RNAnimated.View
              style={[
                styles.drawerContent,
                {
                  transform: [{ translateX: slideAnim }],
                  paddingTop: insets.top + 20,
                },
              ]}
            >
              <View style={styles.drawerHeader}>
                <View style={styles.drawerBrand}>
                  <Image
                    source={require('../../assest/images/firstmed-logo.png')}
                    style={styles.logoImageDrawer}
                    resizeMode="contain"
                  />
                </View>
                <IconButton
                  icon="close"
                  iconColor="#0878be"
                  size={22}
                  onPress={() => toggleDrawer(false)}
                />
              </View>

              <View style={styles.drawerMenu}>
                {drawerItems.map((item) => (
                  <TouchableOpacity
                    key={item.label}
                    activeOpacity={0.75}
                    style={styles.drawerItem}
                    onPress={() => {
                      toggleDrawer(false);
                    }}
                  >
                    <IconButton icon={item.icon} iconColor={item.color} style={styles.drawerItemIcon} size={20} pointerEvents="none" />
                    <Text style={styles.drawerItemLabel}>{item.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <View style={styles.drawerFooter}>
                <Text style={styles.versionText}>Version 2.4.1</Text>
              </View>
            </RNAnimated.View>
            <TouchableOpacity
              style={styles.drawerBackdrop}
              activeOpacity={1}
              onPress={() => toggleDrawer(false)}
            />
          </View>
        </Modal>

        <Modal
          transparent
          visible={!!selectedProduct}
          animationType="fade"
          onRequestClose={() => setSelectedProduct(null)}
        >
          <View style={styles.detailOverlay}>
            <TouchableOpacity
              style={styles.detailBackdrop}
              activeOpacity={1}
              onPress={() => setSelectedProduct(null)}
            />
            {selectedProduct && (
              <View style={styles.detailCard}>
                <IconButton
                  icon="close"
                  iconColor="#0d1b2a"
                  size={20}
                  onPress={() => setSelectedProduct(null)}
                  style={styles.detailCloseBtn}
                />
                <View style={[styles.detailImageWrap, { backgroundColor: selectedProduct.color || '#eef8fc' }]}>
                  <Image
                    source={selectedProduct.image ? (typeof selectedProduct.image === 'string' ? { uri: selectedProduct.image } : selectedProduct.image) : MEDICINE_BANNER_IMAGE}
                    style={styles.detailImage}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.detailTitle}>{selectedProduct.title}</Text>
                {!!selectedProduct.meta && (
                  <Text style={styles.detailMeta}>{selectedProduct.meta}</Text>
                )}
                {!!selectedProduct.offer && (
                  <Text style={styles.detailOffer}>{selectedProduct.offer}</Text>
                )}
                {!!selectedProduct.tags && (
                  <View style={styles.detailTags}>
                    {selectedProduct.tags.map((tag: string) => (
                      <Text key={tag} style={styles.detailTag}>
                        {tag}
                      </Text>
                    ))}
                  </View>
                )}
                <Text style={styles.detailDesc}>
                  Authentic FirstMED product with pharmacist checked details, fast delivery support, and secure checkout.
                </Text>
                <View style={styles.detailPriceRow}>
                  <Text style={styles.detailPrice}>{selectedProduct.price}</Text>
                  {!!selectedProduct.mrp && (
                    <Text style={styles.detailMrp}>{selectedProduct.mrp}</Text>
                  )}
                  {!!selectedProduct.save && (
                    <Text style={styles.detailSave}>{selectedProduct.save}</Text>
                  )}
                </View>
                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.detailAddBtn}
                  onPress={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                >
                  <Text style={styles.detailAddText}>Add to cart</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </Modal>

        {/* Recommended Quantity Popup */}
        <Modal
          transparent
          visible={recQtyPopup}
          animationType="fade"
          onRequestClose={() => { setRecQtyPopup(false); setPendingProduct(null); }}
        >
          <View style={styles.recQtyOverlay}>
            <View style={styles.recQtyCard}>
              {/* Header row */}
              <View style={styles.recQtyHeader}>
                <Text style={styles.recQtyTitle}>Recommended Quantity</Text>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => { setRecQtyPopup(false); setPendingProduct(null); }}
                  style={styles.recQtyClose}
                >
                  <Text style={styles.recQtyCloseText}>✕</Text>
                </TouchableOpacity>
              </View>
              {/* Message */}
              <Text style={styles.recQtyMessage}>
                Buy 2 qty to stock this medicine in one go & save time
              </Text>
              {/* Buttons */}
              <View style={styles.recQtyButtons}>
                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.recQtyBtnOutline}
                  onPress={() => confirmAddToCart(1)}
                >
                  <Text style={styles.recQtyBtnOutlineText}>No, Add only 1</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.recQtyBtnFill}
                  onPress={() => confirmAddToCart(2)}
                >
                  <Text style={styles.recQtyBtnFillText}>Yes, Add 2</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Header - Blue Background, Zomato/Blinkit/1mg Style */}
        <FakeLinearGradient
          style={[
            styles.whiteHeader,
            {
              paddingTop: insets.top + 10,
            },
          ]}
        >
          {/* Top Row: Location Pill + Profile + Cart */}
          <View style={styles.headerTopRow}>
            <TouchableOpacity
              style={[styles.outlineIconBtn, { borderColor: 'rgba(255, 255, 255, 0.35)', backgroundColor: 'rgba(255, 255, 255, 0.15)', marginRight: 6 }]}
              activeOpacity={0.85}
              onPress={() => toggleDrawer(true)}
            >
              <IconButton icon="menu" iconColor="#ffffff" size={20} style={styles.headerIconPad} />
            </TouchableOpacity>

            {/* Left Side: Geolocation current location with GPS Pill */}
            <TouchableOpacity
              style={styles.locationPill}
              activeOpacity={0.8}
              onPress={() => { }}
            >
              <View style={styles.locationGpsIconCircle}>
                <IconButton icon="navigation" iconColor="#ffffff" size={10} style={styles.headerLocIcon} />
              </View>
              <Text style={styles.locationPillText} numberOfLines={1}>
                {loadingLocation ? 'Detecting Location...' : `${currentLocation.city}`}
                {!loadingLocation && currentLocation.pincode ? `, ${currentLocation.pincode}` : ''}
              </Text>
              <IconButton icon="chevron-down" iconColor="#1e293b" size={14} style={styles.locationChevron} />
            </TouchableOpacity>

            {/* Right Side: Profile icon & Cart icon */}
            <View style={styles.headerRightIcons}>
              <TouchableOpacity
                style={[styles.outlineIconBtn, { borderColor: 'rgba(255, 255, 255, 0.35)', backgroundColor: 'rgba(255, 255, 255, 0.15)' }]}
                activeOpacity={0.85}
                onPress={() => navigation.navigate('Account')}
              >
                <IconButton icon="account-outline" iconColor="#ffffff" size={20} style={styles.headerIconPad} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.outlineIconBtn, { borderColor: 'rgba(255, 255, 255, 0.35)', backgroundColor: 'rgba(255, 255, 255, 0.15)' }]}
                activeOpacity={0.85}
                onPress={() => navigation.navigate('Cart')}
              >
                <IconButton icon="shopping-outline" iconColor="#ffffff" size={20} style={styles.headerIconPad} />
                {totalItems > 0 && (
                  <View style={styles.redBadgeMini}>
                    <Text style={styles.redBadgeMiniText}>{totalItems}</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Category tabs - icon above label style like image */}
          <View style={styles.tabsContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScrollContent}>
              {homeCategories.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <TouchableOpacity
                    key={item.id}
                    onPress={() => setActiveTab(item.id)}
                    activeOpacity={0.8}
                    style={styles.categoryTabBtn}
                  >
                    <View style={[
                      styles.categoryImageBox,
                      isActive && styles.categoryImageBoxActive
                    ]}>
                      <Image
                        source={item.image}
                        style={styles.categoryTabImage}
                      />
                    </View>
                    <Text style={[
                      styles.categoryTabText,
                      { color: isActive ? '#0f172a' : '#475569' }, // Darker text at the bottom since gradient is very light/white
                      isActive && styles.categoryTabTextActive
                    ]}>
                      {item.label}
                    </Text>
                    {isActive && <View style={[styles.activeTabUnderline, { backgroundColor: '#0878be' }]} />}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Search + Upload Prescription Row inside Header */}
          <View style={styles.searchAndRxRow}>
            {/* Search Input Box */}
            <View style={styles.searchBarContainer}>
              <IconButton icon="magnify" iconColor="#0878be" size={22} style={styles.searchIcon} />
              <TextInput
                placeholder="Search medicines, health plans..."
                placeholderTextColor="#7b8da1"
                style={styles.newSearchInput}
              />
            </View>

            {/* Upload Prescription Button */}
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.uploadRxBtn}
              onPress={() => navigation.navigate('Rx')}
            >
              <View style={styles.uploadIconCircle}>
                <IconButton icon="upload" iconColor="#ffffff" size={14} style={styles.uploadIconPad} />
              </View>
              <View style={styles.uploadTextCol}>
                <Text style={styles.uploadRxKicker}>Upload</Text>
                <Text style={styles.uploadRxTitle}>Prescription</Text>
              </View>
            </TouchableOpacity>
          </View>
        </FakeLinearGradient>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >

          {/* Promotional sub-bar */}
          <View
            style={[
              styles.promoSubBar,
              {
                backgroundColor: isDark ? '#0f172a' : '#ffffff',
                borderColor: isDark ? '#1e293b' : '#e2e8f0',
              },
            ]}
          >
            <View style={styles.promoItem}>
              <View style={[styles.promoIconCircle, { backgroundColor: isDark ? '#15803d' : '#22c55e' }]}>
                <Text style={styles.promoIconText}>✓</Text>
              </View>
              <Text style={[styles.promoText, { color: isDark ? '#cbd5e1' : '#334155' }]} numberOfLines={1}>Fast delivery</Text>
            </View>
            <View style={[styles.promoDivider, { backgroundColor: isDark ? '#334155' : '#e2e8f0' }]} />
            <View style={styles.promoItem}>
              <View style={[styles.promoIconCircle, { backgroundColor: isDark ? '#15803d' : '#22c55e' }]}>
                <Text style={styles.promoIconText}>✓</Text>
              </View>
              <Text style={[styles.promoText, { color: isDark ? '#cbd5e1' : '#334155' }]} numberOfLines={1}>₹0 Fee</Text>
            </View>
            <View style={[styles.promoDivider, { backgroundColor: isDark ? '#334155' : '#e2e8f0' }]} />
            <View style={styles.promoItem}>
              <View style={[styles.promoIconCircle, { backgroundColor: isDark ? '#15803d' : '#22c55e' }]}>
                <Text style={styles.promoIconText}>✓</Text>
              </View>
              <Text style={[styles.promoText, { color: isDark ? '#cbd5e1' : '#334155' }]} numberOfLines={1}>Genuine Meds</Text>
            </View>
          </View>

          {/* Banner Carousel - Card snapping carousel */}
          <View style={styles.carouselContainer}>
            <ScrollView
              ref={bannerScrollRef}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onScroll={(event) => {
                const slide = Math.round(event.nativeEvent.contentOffset.x / event.nativeEvent.layoutMeasurement.width);
                if (slide !== activeSlide) {
                  setActiveSlide(slide);
                }
              }}
              scrollEventThrottle={16}
            >
              {/* Slide 1 - Local Banner 1 */}
              <View style={[styles.carouselSlide, { width }]}>
                <View style={styles.carouselImageWrap}>
                  <Image
                    source={require('../../assest/images/banner1.jpg')}
                    style={styles.carouselFullImage}
                    resizeMode="cover"
                  />
                </View>
              </View>

              {/* Slide 2 - Local Banner 2 */}
              <View style={[styles.carouselSlide, { width }]}>
                <View style={styles.carouselImageWrap}>
                  <Image
                    source={require('../../assest/images/banner2.jpg')}
                    style={styles.carouselFullImage}
                    resizeMode="cover"
                  />
                </View>
              </View>
            </ScrollView>

            {/* Pagination indicators */}
            <View style={styles.carouselIndicators}>
              {[0, 1].map((_, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.carouselDot,
                    activeSlide === idx && styles.carouselDotActive
                  ]}
                />
              ))}
            </View>
          </View>

          <View style={[styles.content, { paddingHorizontal: horizontalPadding }]}>
            {/* Popular Categories - Delivery in a Flash */}
            <View style={styles.flashSection}>
              <Text style={styles.flashSubtitle}>Popular Categories</Text>
              <Text style={styles.flashTitle}>Delivery in a Flash</Text>
              <View style={styles.flashGrid}>
                {deliveryInFlashCategories.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    activeOpacity={0.8}
                    style={styles.flashCardContainer}
                    onPress={() => navigation.navigate('OTC', { category: item.category })}
                  >
                    <View style={styles.flashCard}>
                      <Image source={item.image} style={styles.flashCardImage} resizeMode="contain" />
                      {item.badge && (
                        <View style={[styles.flashCardBadge, { backgroundColor: item.badgeColor }]}>
                          <Text style={styles.flashCardBadgeText}>{item.badge}</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.flashCardLabel} numberOfLines={2}>{item.title}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <PrescriptionPanel
              animationIndex={7}
              introProgress={productIntro}
              screenHeight={height}
              scrollY={scrollY}
            />

            <AnimatedProductSection introProgress={productIntro}>
              <SectionHeader title="OTC medicines" action="See all" onPress={() => navigation.navigate('OTC', { category: 'otc' })} />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalList}
              >
                {otcProducts.map((product, index) => (
                  <ProductCard
                    key={product.title}
                    product={product}
                    compact
                    animationIndex={index + 8}
                    introProgress={productIntro}
                    screenHeight={height}
                    scrollY={scrollY}
                    onAddToCart={() => handleHomeAddToCart(product)}
                    onIncrement={() => handleHomeIncrement(product)}
                    onDecrement={() => handleHomeDecrement(product)}
                    qty={getProductQty(product)}
                    onOpenDetails={() => navigation.navigate('ProductDetails', { product })}
                    isLiked={isProductLiked(product)}
                    onToggleLike={() => toggleWishlist(product)}
                  />
                ))}
              </ScrollView>

              <SectionHeader title="Self-care essentials" action="See all" onPress={() => navigation.navigate('OTC', { category: 'personal_care' })} />
              <View style={styles.productGrid}>
                {selfCareProducts.map((product, index) => (
                  <ProductCard
                    key={product.title}
                    product={product}
                    animationIndex={index + 16}
                    introProgress={productIntro}
                    screenHeight={height}
                    scrollY={scrollY}
                    onAddToCart={() => handleHomeAddToCart(product)}
                    onIncrement={() => handleHomeIncrement(product)}
                    onDecrement={() => handleHomeDecrement(product)}
                    qty={getProductQty(product)}
                    onOpenDetails={() => navigation.navigate('ProductDetails', { product })}
                    isLiked={isProductLiked(product)}
                    onToggleLike={() => toggleWishlist(product)}
                  />
                ))}
              </View>

              <SectionHeader title="Daily wellness bundles" action="See all" />
              {bundles.map((bundle, index) => (
                <BundleCard
                  key={bundle.title}
                  bundle={bundle}
                  animationIndex={index + 24}
                  introProgress={productIntro}
                  screenHeight={height}
                  scrollY={scrollY}
                  onAddToCart={(e) => handleAddWithAnimation(bundle, e)}
                  onOpenDetails={() => navigation.navigate('ProductDetails', { product: bundle })}
                />
              ))}

              <View style={styles.featuredBrandsContainer}>
                <Text style={styles.featuredBrandsTitle}>Featured brands</Text>
                <View style={styles.brandsGrid}>
                  {brandLogos.map((brand) => (
                    <TouchableOpacity
                      key={brand.id}
                      style={styles.brandGridItem}
                      activeOpacity={0.85}
                    >
                      <View style={styles.brandImageWrapper}>
                        <Image
                          source={brand.image}
                          style={[styles.brandImage, { transform: [{ scale: brand.scale }] }]}
                          resizeMode="contain"
                        />
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.brandSeeAllBtn}
                >
                  <Text style={styles.brandSeeAllText}>See all</Text>
                </TouchableOpacity>
              </View>

              <SectionHeader title="Immunity Boosters" action="See all" />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalList}
              >
                {immunityProducts.map((product, index) => (
                  <ProductCard
                    key={product.title}
                    product={product}
                    compact
                    animationIndex={index + 32}
                    introProgress={productIntro}
                    screenHeight={height}
                    scrollY={scrollY}
                    onAddToCart={() => handleHomeAddToCart(product)}
                    onIncrement={() => handleHomeIncrement(product)}
                    onDecrement={() => handleHomeDecrement(product)}
                    qty={getProductQty(product)}
                    onOpenDetails={() => navigation.navigate('ProductDetails', { product })}
                    isLiked={isProductLiked(product)}
                    onToggleLike={() => toggleWishlist(product)}
                  />
                ))}
              </ScrollView>

              <SectionHeader title="Pet Care" action="See all" />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalList}
              >
                {petProducts.map((product, index) => (
                  <ProductCard
                    key={product.title}
                    product={product}
                    compact
                    animationIndex={index + 40}
                    introProgress={productIntro}
                    screenHeight={height}
                    scrollY={scrollY}
                    onAddToCart={() => handleHomeAddToCart(product)}
                    onIncrement={() => handleHomeIncrement(product)}
                    onDecrement={() => handleHomeDecrement(product)}
                    qty={getProductQty(product)}
                    onOpenDetails={() => navigation.navigate('ProductDetails', { product })}
                    isLiked={isProductLiked(product)}
                    onToggleLike={() => toggleWishlist(product)}
                  />
                ))}
              </ScrollView>
            </AnimatedProductSection>
          </View>
        </ScrollView>


      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  whiteHeader: {
    paddingBottom: 16,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    borderBottomWidth: 0,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 19,
    paddingHorizontal: 8,
    height: 38,
    flex: 1,
    marginRight: 8,
  },
  locationGpsIconCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#0878be',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  headerLocIcon: {
    margin: 0,
    padding: 0,
    transform: [{ rotate: '45deg' }],
  },
  locationPillText: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '600',
    flexShrink: 1,
  },
  locationChevron: {
    margin: 0,
    marginLeft: -4,
  },
  headerRightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  outlineIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  headerIconPad: {
    margin: 0,
  },
  redBadgeMini: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#ff5a5f',
    borderRadius: 7,
    minWidth: 14,
    height: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
    borderWidth: 1,
    borderColor: '#ffffff',
  },
  redBadgeMiniText: {
    color: '#ffffff',
    fontSize: 8,
    fontWeight: '900',
  },
  searchAndRxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 0,
    paddingVertical: 12,
    gap: 10,
  },
  uploadRxBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    borderRadius: 18,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    paddingHorizontal: 10,
    height: 50,
    flex: 1,
  },
  uploadIconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#0878be',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  uploadIconPad: {
    margin: 0,
  },
  uploadTextCol: {
    flex: 1,
    justifyContent: 'center',
  },
  uploadRxKicker: {
    color: '#475569',
    fontSize: 8,
    fontWeight: '800',
    lineHeight: 9,
  },
  uploadRxTitle: {
    color: '#0f172a',
    fontSize: 10.5,
    fontWeight: '900',
    lineHeight: 12,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 24,
    height: 50,
    paddingHorizontal: 12,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    flex: 1.8,
  },
  searchIcon: {
    margin: 0,
    marginRight: 4,
  },
  newSearchInput: {
    flex: 1,
    color: '#1e293b',
    fontSize: 14.5,
    fontWeight: '500',
    paddingVertical: 0,
  },
  locationTextContainer: {
    flex: 1,
  },
  locationKicker: {
    fontSize: 8.5,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 1,
  },
  locationTextLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  locationBold: {
    fontWeight: '800',
  },
  locChevron: {
    margin: 0,
  },
  tabsContainer: {
    paddingTop: 14,
    paddingBottom: 10,
  },
  tabsScrollContent: {
    paddingHorizontal: 16,
    gap: 10,
  },
  categoryTabBtn: {
    alignItems: 'center',
    width: 68,
  },
  categoryImageBox: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ffffff',
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#eef2f6',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  categoryImageBoxActive: {
    borderColor: '#ffffff',
    borderWidth: 2.5,
    shadowColor: '#ffffff',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  categoryTabImage: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    resizeMode: 'cover',
  },
  categoryTabText: {
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 13,
  },
  categoryTabTextActive: {
    color: '#0878be',
    fontWeight: '800',
  },
  activeTabUnderline: {
    width: 14,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#0878be',
    marginTop: 5,
  },
  promoSubBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  promoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    gap: 6,
  },
  promoIconCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#22c55e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  promoIconText: {
    color: '#ffffff',
    fontSize: 9.5,
    fontWeight: '900',
    lineHeight: 11,
    textAlign: 'center',
  },
  promoText: {
    fontSize: 11,
    color: '#334155',
    fontWeight: '700',
    flexShrink: 1,
  },
  promoDivider: {
    width: 1,
    height: 16,
    backgroundColor: '#e2e8f0',
  },
  carouselContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  carouselSlide: {
    paddingHorizontal: 16,
    height: 175,
    justifyContent: 'center',
  },
  carouselImageWrap: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 5,
  },
  bannerSlide: {
    height: 145,
    flexDirection: 'row',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 18,
    overflow: 'hidden',
  },
  bannerTextContainer: {
    flex: 1.2,
    justifyContent: 'center',
  },
  bannerTag: {
    fontSize: 9,
    fontWeight: '800',
    color: '#0369a1',
    letterSpacing: 1,
    marginBottom: 4,
  },
  bannerMainTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#0f172a',
  },
  bannerBigDiscount: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1d4ed8',
    marginTop: 2,
  },
  bannerImageContainer: {
    flex: 0.8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerImage: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
  recommendedSeal: {
    backgroundColor: '#dc2626',
    alignSelf: 'flex-start',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginBottom: 4,
  },
  recommendedSealText: {
    fontSize: 6.5,
    fontWeight: '800',
    color: '#ffffff',
  },
  recommendedSealSub: {
    fontSize: 6.5,
    fontWeight: '900',
    color: '#c8f135',
  },
  creamBrand: {
    fontSize: 8,
    fontWeight: '800',
    color: '#7c2d12',
    marginBottom: 1,
  },
  creamTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#7c2d12',
    lineHeight: 16,
  },
  creamIngredients: {
    fontSize: 8,
    color: '#9a3412',
    fontWeight: '600',
    marginTop: 2,
  },
  creamMockupContainer: {
    flex: 0.8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toneDotsContainer: {
    marginLeft: 6,
    gap: 4,
  },
  toneDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  carouselIndicators: {
    flexDirection: 'row',
    gap: 7,
    marginTop: 12,
  },
  carouselDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#cbd5e1',
  },
  carouselFullImage: {
    width: Dimensions.get('window').width - 32,
    height: 160,
    borderRadius: 16,
  },
  carouselDotActive: {
    backgroundColor: '#0878be',
    width: 22,
    borderRadius: 4,
  },
  content: {
    paddingTop: 4,
  },
  flashSection: {
    marginBottom: 20,
    marginTop: 10,
    borderRadius: 18,
    paddingHorizontal: 10,
    paddingTop: 14,
    paddingBottom: 12,
  },
  flashSubtitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0878be',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  flashTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0f172a',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  flashGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  flashCardContainer: {
    width: '23%',
    alignItems: 'center',
    marginBottom: 4,
  },
  flashCard: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 14,
    backgroundColor: '#e0f2fe',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    position: 'relative',
    overflow: 'hidden',
  },
  flashCardImage: {
    width: '85%',
    height: '85%',
  },
  flashCardBadge: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flashCardBadgeText: {
    color: '#ffffff',
    fontSize: 7,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  flashCardLabel: {
    fontSize: 9.5,
    fontWeight: '600',
    color: '#334155',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 12.5,
    height: 25,
  },
  rxPanel: {
    borderRadius: 18,
    backgroundColor: '#0878be',
    padding: 16,
    marginBottom: 18,
    shadowColor: '#065a8f',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 6,
  },
  lockBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  lockIconWrap: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#c8f135',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  lockBadgeIcon: {
    margin: 0,
  },
  lockPill: {
    color: '#c8f135',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  rxTitle: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 22,
    marginBottom: 4,
  },
  rxSubtitle: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 11.5,
    lineHeight: 16,
    marginBottom: 12,
  },
  rxStatsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  rxStatChip: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  rxStatValue: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '800',
  },
  rxStatLabel: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 9.5,
    fontWeight: '600',
    marginTop: 1,
  },
  rxActions: {
    flexDirection: 'row',
    gap: 10,
  },
  uploadButton: {
    flex: 1,
    backgroundColor: '#c8f135',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaIcon: {
    margin: 0,
    marginRight: 2,
  },
  uploadButtonText: {
    color: '#0f172a',
    fontSize: 12,
    fontWeight: '800',
  },
  otcButton: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.25)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  otcButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
  },
  sectionContainer: {
    marginTop: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    marginTop: 16,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  sectionAccent: {
    width: 4,
    height: 18,
    borderRadius: 2,
    backgroundColor: '#0878be',
    marginRight: 10,
  },
  sectionTitle: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  sectionActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionAction: {
    color: '#0878be',
    fontSize: 12,
    fontWeight: '700',
  },
  sectionActionIcon: {
    margin: 0,
    marginLeft: -4,
  },
  horizontalList: {
    paddingRight: 16,
    gap: 10,
    paddingBottom: 4,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 10,
  },
  productCard: {
    width: '31.5%',
    backgroundColor: 'transparent',
    position: 'relative',
    marginBottom: 16,
  },
  compactProduct: {
    width: 130,
    backgroundColor: 'transparent',
    position: 'relative',
    marginRight: 10,
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#22c55e',
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 2,
    zIndex: 10,
  },
  discountBadgeText: {
    color: '#ffffff',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  wishlistBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
    zIndex: 10,
  },
  wishlistIcon: {
    margin: 0,
    padding: 0,
    width: 26,
    height: 26,
  },
  productArt: {
    height: 124,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    overflow: 'hidden',
  },
  gridProductArt: {
    height: 104,
    borderRadius: 12,
  },
  productInfoTap: {
    paddingHorizontal: 2,
    paddingTop: 8,
    minHeight: 58,
  },
  productCardImage: {
    width: 112,
    height: 112,
    resizeMode: 'contain',
  },
  gridProductCardImage: {
    width: 92,
    height: 92,
  },
  productTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e293b',
    minHeight: 32,
    lineHeight: 16,
    marginBottom: 2,
  },
  productMeta: {
    fontSize: 10,
    color: '#94a3b8',
    fontWeight: '500',
    marginBottom: 4,
  },
  productBottom: {
    alignItems: 'stretch',
    paddingHorizontal: 2,
    marginTop: 4,
    gap: 8,
  },
  priceContainer: {
    alignSelf: 'stretch',
  },
  productPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    columnGap: 4,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0878be',
  },
  productOriginalPrice: {
    fontSize: 10,
    color: '#94a3b8',
    textDecorationLine: 'line-through',
    marginTop: 1,
  },
  productDiscountText: {
    color: '#16a34a',
    fontSize: 10,
    fontWeight: '800',
    marginTop: 2,
  },
  addButton: {
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
  },
  addButtonText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  pillStepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1.5,
    padding: 2,
    height: 36,
    alignSelf: 'stretch',
    justifyContent: 'space-between',
  },
  pillBtn: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillBtnText: {
    color: '#ffffff',
    fontSize: 12,
  },
  brandList: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 16,
  },
  featuredBrandsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 18,
    backgroundColor: 'transparent',
    marginTop: 6,
  },
  featuredBrandsTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 16,
  },
  brandsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
    marginBottom: 16,
  },
  brandGridItem: {
    width: '30%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandImageWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    overflow: 'hidden',
  },
  brandImage: {
    width: '75%',
    height: '75%',
    transform: [{ scale: 1.85 }],
  },
  brandSeeAllBtn: {
    width: '100%',
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  brandSeeAllText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#f43f5e',
  },
  pillQtyText: {
    fontSize: 12,
    fontWeight: '800',
    minWidth: 18,
    textAlign: 'center',
  },
  bundleCard: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    padding: 16,
    marginBottom: 14,
    backgroundColor: '#ffffff',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  bundleLayout: {
    flexDirection: 'row',
  },
  bundleLeft: {
    flex: 1.8,
    justifyContent: 'center',
  },
  bundleOfferRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  offerPill: {
    color: '#15803d',
    backgroundColor: '#ffffff',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    fontSize: 8.5,
    fontWeight: '800',
  },
  bundleTitle: {
    color: '#0f172a',
    fontSize: 14,
    fontWeight: '800',
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginVertical: 6,
  },
  tagPill: {
    color: '#475569',
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    fontSize: 8.5,
    fontWeight: '600',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceContainerBundle: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  bundlePrice: {
    color: '#0878be',
    fontSize: 16,
    fontWeight: '800',
  },
  bundleMrp: {
    color: '#64748b',
    fontSize: 11,
    textDecorationLine: 'line-through',
  },
  savePill: {
    color: '#15803d',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
  bundleRight: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bundleImageWrap: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  bundleImage: {
    width: 44,
    height: 44,
    resizeMode: 'contain',
  },
  bundleAddButton: {
    height: 26,
    width: 64,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1.5,
    borderColor: '#0878be',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bundleAddText: {
    color: '#0878be',
    fontSize: 11,
    fontWeight: '800',
  },
  detailOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  detailBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  detailCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 18,
  },
  detailCloseBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    zIndex: 10,
  },
  detailImageWrap: {
    height: 140,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  detailImage: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
  },
  detailMeta: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  detailOffer: {
    alignSelf: 'flex-start',
    marginTop: 8,
    backgroundColor: '#dcfce7',
    color: '#15803d',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    fontSize: 9.5,
    fontWeight: '700',
  },
  detailTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 10,
  },
  detailTag: {
    color: '#0878be',
    backgroundColor: '#f0f9ff',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 9,
    fontWeight: '600',
  },
  detailDesc: {
    fontSize: 11.5,
    color: '#64748b',
    lineHeight: 16,
    marginTop: 10,
  },
  detailPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    marginBottom: 14,
  },
  detailPrice: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0878be',
  },
  detailMrp: {
    fontSize: 13,
    color: '#94a3b8',
    textDecorationLine: 'line-through',
  },
  detailSave: {
    fontSize: 12,
    color: '#16a34a',
    fontWeight: '700',
  },
  detailAddBtn: {
    height: 44,
    borderRadius: 12,
    backgroundColor: '#0878be',
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailAddText: {
    color: '#ffffff',
    fontSize: 13.5,
    fontWeight: '800',
  },
  drawerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    flexDirection: 'row',
  },
  drawerBackdrop: {
    flex: 1,
  },
  drawerContent: {
    width: 280,
    backgroundColor: '#ffffff',
    height: '100%',
  },
  drawerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  drawerBrand: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoImageDrawer: {
    height: 32,
    width: 110,
  },
  drawerMenu: {
    flex: 1,
    paddingTop: 8,
    backgroundColor: '#ffffff',
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  drawerItemIcon: {
    margin: 0,
    marginRight: 10,
  },
  drawerItemLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  drawerFooter: {
    paddingHorizontal: 16,
    paddingTop: 16,
    backgroundColor: '#ffffff',
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  versionText: {
    fontSize: 11,
    color: '#94a3b8',
    textAlign: 'center',
    fontWeight: '600',
  },
  headerProfileContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    marginRight: 10,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  headerProfileImage: {
    width: 42,
    height: 42,
    borderRadius: 21,
    resizeMode: 'cover',
  },
  flyingImage: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    zIndex: 9999,
    resizeMode: 'contain',
  },
  // Missing popup styles
  recQtyOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  recQtyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  recQtyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  recQtyTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0d1b2a',
    flex: 1,
  },
  recQtyClose: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recQtyCloseText: {
    fontSize: 16,
    color: '#0878be',
    fontWeight: '700',
  },
  recQtyMessage: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0d1b2a',
    lineHeight: 22,
    marginBottom: 28,
  },
  recQtyButtons: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'flex-end',
  },
  recQtyBtnOutline: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: '#d0d8e4',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  recQtyBtnOutlineText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
  },
  recQtyBtnFill: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#0878be',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recQtyBtnFillText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#ffffff',
  },
});

export default HomeScreen;
