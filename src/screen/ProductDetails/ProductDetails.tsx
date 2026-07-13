import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Button,
  Card,
  IconButton,
  MD3LightTheme as DefaultTheme,
  PaperProvider,
  Text as PaperText,
} from 'react-native-paper';
import { useCart } from '../../context/CartContext';

const { width } = Dimensions.get('window');
const STATIC_CARD_IMAGE = 'https://img.icons8.com/fluency/96/pills.png';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0878be',
    secondary: '#c8f135',
  },
};

const StarRating = ({ rating, size = 16 }: { rating: number; size?: number }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    const iconName = i <= rating ? 'star' : 'star-outline';
    stars.push(
      <IconButton
        key={i}
        icon={iconName}
        iconColor="#f59e0b"
        size={size}
        style={{ margin: 0, padding: 0, width: size + 4, height: size + 4 }}
      />
    );
  }
  return <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>{stars}</View>;
};

// Mock specifications and FAQs based on products
const getProductExtraDetails = (title: string) => {
  const normalized = title.toLowerCase();
  if (normalized.includes('himalaya') || normalized.includes('face wash')) {
    return {
      description: 'Himalaya Purifying Neem Face Wash is a soap-free, herbal formulation that clears impurities and helps clear pimples. A natural blend of Neem and Turmeric brings together their antibacterial and antifungal properties to prevent the recurrence of acne over time.',
      benefits: [
        'Soap-free daily use face wash',
        'Cleanses skin and removes excess oil',
        'Antibacterial properties of Neem prevent acne',
        'Turmeric helps control pimples and keeps skin soft',
      ],
      howToUse: 'Moisten face, apply a small quantity of Purifying Neem Face Wash and gently work up a lather using a circular motion. Wash off and pat dry. Use twice daily.',
      specifications: [
        { key: 'Manufacturer', value: 'The Himalaya Drug Company' },
        { key: 'Key Ingredients', value: 'Neem Extract, Turmeric' },
        { key: 'Form', value: 'Gel' },
        { key: 'Skin Type', value: 'All skin types (best for acne-prone skin)' },
        { key: 'Expiry Date', value: 'August 2027' },
      ],
    };
  } else if (normalized.includes('crocin') || normalized.includes('paracetamol')) {
    return {
      description: 'Crocin Advance 500mg Tablets are fast-release pain relievers and fever reducers. Formulated with Optizorb technology, it starts releasing its medicine in just 5 minutes for rapid action against headache, joint pain, toothache, and fever.',
      benefits: [
        'Fast pain relief with Optizorb technology',
        'Effective against mild to moderate pain',
        'Reduces body temperature during fever quickly',
        'Gentle on the stomach when taken as directed',
      ],
      howToUse: 'Adults: Take 1-2 tablets every 4-6 hours as needed. Do not exceed 8 tablets in 24 hours. Consult a doctor if symptoms persist.',
      specifications: [
        { key: 'Manufacturer', value: 'GlaxoSmithKline Pharmaceuticals Ltd' },
        { key: 'Composition', value: 'Paracetamol IP 500mg' },
        { key: 'Form', value: 'Tablet' },
        { key: 'Prescription Required', value: 'No (OTC)' },
        { key: 'Expiry Date', value: 'December 2027' },
      ],
    };
  } else if (normalized.includes('dettol') || normalized.includes('handwash')) {
    return {
      description: 'Dettol Liquid Handwash protects against 100 illness-causing germs. pH-balanced and enriched with moisturizers, it keeps hands hygienically clean, soft, and refreshed after every wash.',
      benefits: [
        '10 times better protection against germs vs ordinary soaps',
        'pH-balanced formula is soft on skin',
        'Enriched with added moisturizers',
        'Pleasant fragrance for a refreshed feeling',
      ],
      howToUse: 'Press nozzle gently to get Dettol Liquid Handwash on wet hands. Rub hands thoroughly, including nails and back of hands. Rinse well with water.',
      specifications: [
        { key: 'Manufacturer', value: 'Reckitt Benckiser India Pvt Ltd' },
        { key: 'Fragrance', value: 'Original / Pine' },
        { key: 'Form', value: 'Liquid Soap' },
        { key: 'Pack Type', value: 'Pump bottle' },
        { key: 'Expiry Date', value: 'October 2027' },
      ],
    };
  } else {
    return {
      description: 'Authentic FirstMED healthcare product, verified for quality, safety, and standards. Designed to support your daily wellness journey with reliable efficacy.',
      benefits: [
        'Premium quality assurance',
        'Standardized packaging and storage',
        'Verified for chemical & biological safety',
        '門診/Doorstep delivery ready',
      ],
      howToUse: 'Use as directed by your healthcare professional or refer to the product packaging instructions.',
      specifications: [
        { key: 'Manufacturer', value: 'FirstMED Certified Partner' },
        { key: 'Category', value: 'Daily Essentials & Wellness' },
        { key: 'Form', value: 'Standard Pack' },
        { key: 'Storage', value: 'Store in a cool, dry place away from sunlight' },
        { key: 'Expiry Date', value: 'September 2027' },
      ],
    };
  }
};

const mockReviews = [
  {
    id: 'r1',
    name: 'Aman Sharma',
    rating: 5,
    date: '24 June 2026',
    comment: 'Super fast delivery from FirstMED! The product packaging was excellent and the product is 100% genuine. Highly recommended!',
    verified: true,
  },
  {
    id: 'r2',
    name: 'Pooja Verma',
    rating: 4,
    date: '12 May 2026',
    comment: 'Very good quality product. Results are visible after regular usage. Standard price and prompt service.',
    verified: true,
  },
  {
    id: 'r3',
    name: 'Rahul Khanna',
    rating: 5,
    date: '03 April 2026',
    comment: 'Been buying this from FirstMED for months. Best discount compared to physical pharmacy shops. Doctor approved!',
    verified: true,
  },
];

export default function ProductDetailsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const [activeTab, setActiveTab] = useState<'info' | 'spec' | 'reviews'>('info');

  const product = route.params?.product;

  const isLiked = product
    ? wishlist.some((item: any) => String(item.id || item.title) === String(product.id || product.title))
    : false;

  if (!product) {
    return (
      <PaperProvider theme={theme}>
        <View style={[styles.container, { paddingBottom: insets.bottom }]}>
          <View style={[styles.header, { paddingTop: insets.top, height: 56 + insets.top }]}>
            <IconButton icon="arrow-left" iconColor="#ffffff" size={24} onPress={() => navigation.navigate('Home')} />
            <PaperText style={styles.headerTitle}>Product Details</PaperText>
          </View>
          <View style={styles.emptyWrap}>
            <PaperText style={styles.emptyTitle}>No product selected</PaperText>
            <Button mode="contained" onPress={() => navigation.navigate('Home')} style={styles.primaryBtn}>
              Back to Home
            </Button>
          </View>
        </View>
      </PaperProvider>
    );
  }

  const extraDetails = getProductExtraDetails(product.title);

  return (
    <PaperProvider theme={theme}>
      <View style={[styles.container, { paddingBottom: insets.bottom }]}>
        {/* Premium Header */}
        <View style={[styles.header, { paddingTop: insets.top, height: 56 + insets.top }]}>
          <IconButton
            icon="arrow-left"
            iconColor="#ffffff"
            size={24}
            onPress={() => navigation.navigate('Home')}
            style={styles.headerBack}
          />
          <PaperText style={styles.headerTitle} numberOfLines={1}>
            {product.title}
          </PaperText>
          <View style={{ flex: 1 }} />
          <IconButton
            icon={isLiked ? 'heart' : 'heart-outline'}
            iconColor={isLiked ? '#ff4f4f' : '#ffffff'}
            size={22}
            onPress={() => toggleWishlist(product)}
            style={styles.headerIconBtn}
          />
          <IconButton
            icon="cart-outline"
            iconColor="#ffffff"
            size={22}
            onPress={() => navigation.navigate('Cart')}
            style={styles.headerIconBtn}
          />
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Hero Section Card */}
          <Card style={styles.heroCard} mode="contained">
            {!!product.offer && (
              <View style={styles.offerBadge}>
                <PaperText style={styles.offerText}>{product.offer}</PaperText>
              </View>
            )}
            <View style={styles.imageWrap}>
              <Image
                source={typeof product.image === 'string' ? { uri: product.image } : product.image || { uri: STATIC_CARD_IMAGE }}
                style={styles.productImage}
              />
            </View>
          </Card>

          {/* Title & Core Details */}
          <View style={styles.coreDetailsContainer}>
            <PaperText style={styles.brandLabel}>{product.brand || 'FirstMED Assured'}</PaperText>
            <PaperText style={styles.titleText}>{product.title}</PaperText>
            <PaperText style={styles.metaText}>{product.meta || product.packSize || '1 Unit'}</PaperText>

            {/* Rating Summary Row */}
            <View style={styles.ratingOverviewRow}>
              <View style={styles.ratingPill}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                  <IconButton icon="star" iconColor="#137333" size={12} style={{ margin: 0, padding: 0, width: 14, height: 14 }} />
                  <PaperText style={styles.ratingStarText}>4.6</PaperText>
                </View>
              </View>
              <PaperText style={styles.ratingCountText}>128 Ratings & 3 Reviews</PaperText>
            </View>

            {/* Price section */}
            <View style={styles.priceContainer}>
              <View style={styles.priceRow}>
                <PaperText style={styles.priceText}>{product.price}</PaperText>
                {!!product.mrp && <PaperText style={styles.mrpText}>{product.mrp}</PaperText>}
                <PaperText style={styles.discountPercentText}>20% OFF</PaperText>
              </View>
              <PaperText style={styles.taxLabel}>Inclusive of all taxes</PaperText>
            </View>
          </View>

          {/* Quick Safety Assurances */}
          <View style={styles.assuranceRow}>
            <View style={styles.assuranceBox}>
              <IconButton icon="shield-check" iconColor="#10b981" size={24} style={styles.assuranceIcon} />
              <PaperText style={styles.assuranceTitle}>100% Genuine</PaperText>
            </View>
            <View style={styles.assuranceBox}>
              <IconButton icon="truck-fast" iconColor="#0878be" size={24} style={styles.assuranceIcon} />
              <PaperText style={styles.assuranceTitle}>Free & Fast Delivery</PaperText>
            </View>
            <View style={styles.assuranceBox}>
              <IconButton icon="refresh" iconColor="#f59e0b" size={24} style={styles.assuranceIcon} />
              <PaperText style={styles.assuranceTitle}>Easy Returns</PaperText>
            </View>
          </View>

          {/* Product Description Card */}
          <Card style={styles.detailsContentCard} mode="contained">
            <View style={styles.tabContent}>
              <PaperText style={styles.contentTitle}>Product Description</PaperText>
              <PaperText style={styles.contentBody}>{extraDetails.description}</PaperText>

              <View style={styles.contentDivider} />

              <PaperText style={styles.contentTitle}>Key Benefits</PaperText>
              {extraDetails.benefits.map((benefit, index) => (
                <View key={index} style={styles.bulletRow}>
                  <PaperText style={styles.bulletDot}>•</PaperText>
                  <PaperText style={styles.bulletText}>{benefit}</PaperText>
                </View>
              ))}

              <View style={styles.contentDivider} />

              <PaperText style={styles.contentTitle}>How to Use</PaperText>
              <PaperText style={styles.contentBody}>{extraDetails.howToUse}</PaperText>
            </View>
          </Card>

          {/* Specifications Card */}
          <Card style={styles.detailsContentCard} mode="contained">
            <View style={styles.tabContent}>
              <PaperText style={styles.contentTitle}>Specifications</PaperText>
              <View style={styles.tableContainer}>
                {extraDetails.specifications.map((spec, index) => (
                  <View key={index} style={[styles.tableRow, index % 2 === 0 && styles.tableRowEven]}>
                    <View style={styles.tableColLabel}>
                      <PaperText style={styles.tableLabelText}>{spec.key}</PaperText>
                    </View>
                    <View style={styles.tableColVal}>
                      <PaperText style={styles.tableValText}>{spec.value}</PaperText>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </Card>

          {/* Ratings & Customer Reviews Card */}
          <Card style={styles.detailsContentCard} mode="contained">
            <View style={styles.tabContent}>
              <PaperText style={styles.contentTitle}>Ratings & Reviews Summary</PaperText>
              <View style={styles.reviewSummaryHeader}>
                <View style={styles.reviewAverageBox}>
                  <PaperText style={styles.avgRatingBig}>4.6</PaperText>
                  <StarRating rating={5} size={10} />
                  <PaperText style={styles.ratingSubLabel}>out of 5 stars</PaperText>
                </View>
                <View style={styles.ratingBarsContainer}>
                  <View style={styles.ratingBarRow}>
                    <PaperText style={styles.barStarNum}>5 Star</PaperText>
                    <View style={styles.barBg}><View style={[styles.barFill, { width: '75%' }]} /></View>
                    <PaperText style={styles.barPercent}>75%</PaperText>
                  </View>
                  <View style={styles.ratingBarRow}>
                    <PaperText style={styles.barStarNum}>4 Star</PaperText>
                    <View style={styles.barBg}><View style={[styles.barFill, { width: '20%' }]} /></View>
                    <PaperText style={styles.barPercent}>20%</PaperText>
                  </View>
                  <View style={styles.ratingBarRow}>
                    <PaperText style={styles.barStarNum}>3 Star</PaperText>
                    <View style={styles.barBg}><View style={[styles.barFill, { width: '5%' }]} /></View>
                    <PaperText style={styles.barPercent}>5%</PaperText>
                  </View>
                </View>
              </View>

              <View style={styles.contentDivider} />

              <PaperText style={styles.contentTitle}>Customer Reviews</PaperText>
              {mockReviews.map((rev) => (
                <View key={rev.id} style={styles.reviewCard}>
                  <View style={styles.reviewHeaderRow}>
                    <PaperText style={styles.reviewerName}>{rev.name}</PaperText>
                    <PaperText style={styles.reviewDate}>{rev.date}</PaperText>
                  </View>
                  <View style={styles.reviewStarRow}>
                    <StarRating rating={rev.rating} size={12} />
                    {rev.verified && (
                      <View style={styles.verifiedBadge}>
                        <PaperText style={styles.verifiedBadgeText}>Verified Purchase</PaperText>
                      </View>
                    )}
                  </View>
                  <PaperText style={styles.reviewComment}>{rev.comment}</PaperText>
                </View>
              ))}
            </View>
          </Card>
        </ScrollView>

        {/* Persistent Premium Bottom Cart Actions Bar */}
        <View style={[styles.bottomBar, { paddingBottom: insets.bottom > 0 ? insets.bottom : 12 }]}>
          <View style={styles.bottomPriceCol}>
            <PaperText style={styles.bottomPriceLabel}>Price to pay</PaperText>
            <PaperText style={styles.bottomPriceVal}>{product.price}</PaperText>
          </View>
          <TouchableOpacity
            activeOpacity={0.88}
            style={styles.addToCartBtn}
            onPress={() => {
              addToCart(product);
              navigation.navigate('Cart');
            }}
          >
            <IconButton icon="cart-plus" iconColor="#ffffff" size={20} style={styles.addToCartIcon} pointerEvents="none" />
            <PaperText style={styles.addToCartText}>Add to Cart</PaperText>
          </TouchableOpacity>
        </View>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#0878be',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
  },
  headerBack: {
    margin: 0,
  },
  headerIconBtn: {
    margin: 0,
    marginLeft: 4,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
    maxWidth: width * 0.5,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  heroCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 1,
  },
  offerBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: '#dcfce7',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    zIndex: 10,
  },
  offerText: {
    color: '#15803d',
    fontSize: 9.5,
    fontWeight: '900',
  },
  imageWrap: {
    width: '100%',
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 16,
  },
  productImage: {
    width: 140,
    height: 140,
    resizeMode: 'contain',
  },
  coreDetailsContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 18,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  brandLabel: {
    color: '#0878be',
    fontSize: 11.5,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  titleText: {
    color: '#0f172a',
    fontSize: 20,
    fontWeight: '900',
    marginTop: 4,
    lineHeight: 25,
  },
  metaText: {
    color: '#64748b',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 6,
  },
  ratingOverviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 8,
  },
  ratingPill: {
    backgroundColor: '#e6f4ea',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
  },
  ratingStarText: {
    color: '#137333',
    fontSize: 12,
    fontWeight: '800',
  },
  ratingCountText: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '700',
  },
  priceContainer: {
    marginTop: 18,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  priceText: {
    color: '#0878be',
    fontSize: 24,
    fontWeight: '900',
  },
  mrpText: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'line-through',
  },
  discountPercentText: {
    color: '#16a34a',
    fontSize: 13,
    fontWeight: '800',
  },
  taxLabel: {
    color: '#94a3b8',
    fontSize: 10.5,
    fontWeight: '600',
    marginTop: 4,
  },
  assuranceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 8,
    marginTop: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  assuranceBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  assuranceIcon: {
    margin: 0,
    backgroundColor: '#f8fafc',
    marginBottom: 4,
  },
  assuranceTitle: {
    color: '#0f172a',
    fontSize: 9.5,
    fontWeight: '800',
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    marginTop: 18,
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabBtnActive: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  tabText: {
    color: '#64748b',
    fontSize: 12.5,
    fontWeight: '800',
  },
  tabTextActive: {
    color: '#0878be',
  },
  detailsContentCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 1,
  },
  tabContent: {
    paddingVertical: 4,
  },
  contentTitle: {
    color: '#0f172a',
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 10,
  },
  contentBody: {
    color: '#475569',
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: '500',
  },
  contentDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 16,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 6,
    paddingLeft: 4,
    gap: 8,
  },
  bulletDot: {
    color: '#0878be',
    fontSize: 14,
    lineHeight: 18,
  },
  bulletText: {
    flex: 1,
    color: '#475569',
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: '500',
  },
  tableContainer: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  tableRowEven: {
    backgroundColor: '#f8fafc',
  },
  tableColLabel: {
    flex: 1,
    paddingRight: 10,
  },
  tableLabelText: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '800',
  },
  tableColVal: {
    flex: 1.5,
  },
  tableValText: {
    color: '#0f172a',
    fontSize: 12,
    fontWeight: '800',
  },
  reviewSummaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  reviewAverageBox: {
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    width: 100,
  },
  avgRatingBig: {
    color: '#0f172a',
    fontSize: 32,
    fontWeight: '900',
  },
  starsLabelText: {
    color: '#f59e0b',
    fontSize: 12,
    marginVertical: 2,
  },
  ratingSubLabel: {
    color: '#64748b',
    fontSize: 8.5,
    fontWeight: '700',
  },
  ratingBarsContainer: {
    flex: 1,
    gap: 6,
  },
  ratingBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  barStarNum: {
    color: '#475569',
    fontSize: 11,
    fontWeight: '800',
    width: 24,
    textAlign: 'right',
  },
  barBg: {
    flex: 1,
    height: 6,
    backgroundColor: '#f1f5f9',
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: '#f59e0b',
    borderRadius: 3,
  },
  barPercent: {
    color: '#64748b',
    fontSize: 11,
    fontWeight: '800',
    width: 30,
  },
  reviewCard: {
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingVertical: 14,
  },
  reviewHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewerName: {
    color: '#0f172a',
    fontSize: 12.5,
    fontWeight: '900',
  },
  reviewDate: {
    color: '#94a3b8',
    fontSize: 11,
    fontWeight: '700',
  },
  reviewStarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 8,
  },
  starTextGold: {
    color: '#f59e0b',
    fontSize: 11,
    letterSpacing: 1.5,
  },
  verifiedBadge: {
    backgroundColor: '#e6f4ea',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  verifiedBadgeText: {
    color: '#137333',
    fontSize: 8.5,
    fontWeight: '800',
  },
  reviewComment: {
    color: '#475569',
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '500',
    marginTop: 8,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingHorizontal: 16,
    paddingTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    zIndex: 999,
  },
  bottomPriceCol: {
    flexDirection: 'column',
  },
  bottomPriceLabel: {
    color: '#94a3b8',
    fontSize: 9,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  bottomPriceVal: {
    color: '#0878be',
    fontSize: 18,
    fontWeight: '900',
    marginTop: 1,
  },
  addToCartBtn: {
    height: 40,
    borderRadius: 12,
    backgroundColor: '#0878be',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  addToCartIcon: {
    margin: 0,
    marginRight: 2,
  },
  addToCartText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '900',
  },
  primaryBtn: {
    backgroundColor: '#0878be',
    borderRadius: 12,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyTitle: {
    color: '#0d1b2a',
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 16,
  },
});
