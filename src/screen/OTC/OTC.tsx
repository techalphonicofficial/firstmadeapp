import React, { useState, useEffect } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useWindowDimensions } from 'react-native';
import {
  Badge,
  Button,
  Card,
  IconButton,
  MD3LightTheme as DefaultTheme,
  PaperProvider,
  Text as PaperText,
} from 'react-native-paper';
import { useCart } from '../../context/CartContext';
import { useAppTheme } from '../../context/ThemeContext';
import { OTCSkeleton } from '../../components/Skeleton';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0878be',
    secondary: '#f3d900',
  },
};

const banners = [
  { id: '1', title: 'Flat 25% Off', sub: 'On all prescription medicines', tag: 'LIMITED TIME', color: '#eef8fc', textCol: '#0878be', bgAccent: '#cfe4f1', image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=150&q=80' },
  { id: '2', title: 'Quick Verification', sub: 'Upload Rx and get verified in 15 mins', tag: 'FAST RX', color: '#eefcf5', textCol: '#16a34a', bgAccent: '#cbf3df', image: 'https://images.unsplash.com/photo-1607619056574-7b8d304a3b6f?auto=format&fit=crop&w=150&q=80' },
  { id: '3', title: 'Super Saver Meds', sub: 'Up to 35% discount on monthly refills', tag: 'MONTHLY DEAL', color: '#fff9e6', textCol: '#d97706', bgAccent: '#f9eecc', image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=150&q=80' },
];

const categories = [
  { id: 'all', label: 'All Products', count: '12,000+ items', color: '#eef8fc', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=150&q=80' },
  { id: 'prescription', label: 'Prescription', count: '3,500+ items', color: '#fff9e6', image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=150&q=80' },
  { id: 'otc', label: 'OTC Medicines', count: '8,500+ items', color: '#eefcf5', image: 'https://images.unsplash.com/photo-1607619056574-7b8d304a3b6f?auto=format&fit=crop&w=150&q=80' },
  { id: 'personal_care', label: 'Personal Care', count: '5,000+ items', color: '#f5f0fa', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=150&q=80' },
  { id: 'health_devices', label: 'Health Devices', count: '2,000+ items', color: '#fdf3f5', image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=150&q=80' },
];

const catalogProducts = [
  // OTC Medicines
  {
    id: 'otc_1',
    title: 'Crocin Advance 500mg',
    brand: 'Crocin',
    rating: '4.5',
    packSize: '15 Tablets',
    price: 48,
    mrp: 60,
    discount: '20% OFF',
    color: '#eef8fc',
    image: require('../../assest/images/fig0060_1_nov_23.webp'),
    inStock: true,
    category: 'otc',
    type: 'otc',
  },
  {
    id: 'otc_2',
    title: 'Amoxicillin 500mg',
    brand: 'Generic',
    rating: '4.3',
    packSize: '10 Tablets',
    price: 129,
    mrp: 161,
    discount: '20% OFF',
    color: '#fff9e6',
    image: require('../../assest/images/APT0077_1-JULY23_1.webp'),
    inStock: true,
    category: 'otc',
    type: 'otc',
  },
  {
    id: 'otc_3',
    title: 'Paracetamol 650mg',
    brand: 'Generic',
    rating: '4.4',
    packSize: '15 Tablets',
    price: 30,
    mrp: 38,
    discount: '20% OFF',
    color: '#eefcf5',
    image: require('../../assest/images/paracetamol_650mg.webp'),
    inStock: true,
    category: 'otc',
    type: 'otc',
  },
  // Personal Care (Self-care essentials)
  {
    id: 'pc_1',
    title: 'Himalaya Purifying Face Wash',
    brand: 'Himalaya',
    rating: '4.6',
    packSize: '150ml',
    price: 180,
    mrp: 225,
    discount: '20% OFF',
    color: '#eef8fc',
    image: require('../../assest/images/HIM0493_1-JULY23_1.jpg'),
    inStock: true,
    category: 'personal_care',
    type: 'otc',
  },
  {
    id: 'pc_2',
    title: 'Dettol Liquid Handwash',
    brand: 'Dettol',
    rating: '4.5',
    packSize: '200ml',
    price: 99,
    mrp: 124,
    discount: '20% OFF',
    color: '#f5f0fa',
    image: require('../../assest/images/SEB0143_1-AUG23_1.jpg'),
    inStock: true,
    category: 'personal_care',
    type: 'otc',
  },
  {
    id: 'pc_3',
    title: 'Nivea Soft Cream',
    brand: 'Nivea',
    rating: '4.4',
    packSize: '100ml',
    price: 240,
    mrp: 300,
    discount: '20% OFF',
    color: '#eefcf5',
    image: require('../../assest/images/cer0008_jun_3rd_1_.webp'),
    inStock: true,
    category: 'personal_care',
    type: 'otc',
  },
  {
    id: 'pc_4',
    title: 'Aveeno Daily Moisturizer',
    brand: 'Aveeno',
    rating: '4.7',
    packSize: '200ml Bottle',
    price: 380,
    mrp: 475,
    discount: '20% OFF',
    color: '#eef8fc',
    image: require('../../assest/images/ave0205_1.jpg'),
    inStock: true,
    category: 'personal_care',
    type: 'otc',
  },
  {
    id: 'pc_5',
    title: 'CeraVe Moisturizing Lotion',
    brand: 'CeraVe',
    rating: '4.8',
    packSize: '236ml Bottle',
    price: 490,
    mrp: 613,
    discount: '20% OFF',
    color: '#fdf3f5',
    image: require('../../assest/images/cer0008_jun_3rd_1_.webp'),
    inStock: true,
    category: 'personal_care',
    type: 'otc',
  },
  {
    id: 'pc_6',
    title: 'Gentle Care Cleanser',
    brand: 'Sebamed',
    rating: '4.5',
    packSize: '150ml',
    price: 190,
    mrp: 238,
    discount: '20% OFF',
    color: '#fff9e6',
    image: require('../../assest/images/SEB0143_1-AUG23_1.jpg'),
    inStock: true,
    category: 'personal_care',
    type: 'otc',
  },
  // Prescription / Wellness (Immunity Boosters)
  {
    id: 'pr_1',
    title: 'Vitamin C Chewable',
    brand: 'Limcee',
    rating: '4.5',
    packSize: '30 Tablets',
    price: 75,
    mrp: 94,
    discount: '20% OFF',
    color: '#eefcf5',
    image: require('../../assest/images/vitamins_minerals.jpg'),
    inStock: true,
    category: 'prescription',
    type: 'prescription',
  },
  {
    id: 'pr_2',
    title: 'Zincovit Tablets',
    brand: 'Apex',
    rating: '4.6',
    packSize: '15 Tablets',
    price: 110,
    mrp: 138,
    discount: '20% OFF',
    color: '#fff9e6',
    image: require('../../assest/images/protein_supplements_1.jpg'),
    inStock: true,
    category: 'prescription',
    type: 'prescription',
  },
  {
    id: 'pr_3',
    title: 'Immunity Booster Capsule',
    brand: 'Himalaya',
    rating: '4.4',
    packSize: '60 capsules',
    price: 320,
    mrp: 400,
    discount: '20% OFF',
    color: '#eef8fc',
    image: require('../../assest/images/vitamins_minerals.jpg'),
    inStock: true,
    category: 'prescription',
    type: 'prescription',
  },
];

export default function OTCScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { addToCart, totalItems, wishlist, toggleWishlist, cartItems, updateQuantity, removeFromCart } = useCart();
  const route = useRoute<any>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const getLocalQty = (product: any): number => {
    const id = String(product.id || product.title);
    const cartItem = cartItems.find((item: any) => item.id === id);
    return cartItem ? cartItem.quantity : 0;
  };

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState(route.params?.category || 'otc');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'otc' | 'prescription'>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'low-high' | 'high-low'>('popular');

  // UI Modals
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<any>(null);

  const { width } = useWindowDimensions();

  useEffect(() => {
    if (route.params?.category) {
      setSelectedCategory(route.params.category);
    }
  }, [route.params?.category]);

  const isProductLiked = (product: any) => {
    return wishlist.some((item: any) => String(item.id || item.title) === String(product.id || product.title));
  };

  const handleQuickView = (product: any) => {
    navigation.navigate('ProductDetails', { product });
  };

  const handleAddToCart = (product: any) => {
    addToCart(product);
  };

  const handleIncrement = (product: any) => {
    const id = String(product.id || product.title);
    const qty = getLocalQty(product);
    updateQuantity(id, qty + 1);
  };

  const handleDecrement = (product: any) => {
    const id = String(product.id || product.title);
    const qty = getLocalQty(product);
    if (qty <= 1) {
      removeFromCart(id);
    } else {
      updateQuantity(id, qty - 1);
    }
  };

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedType('all');
    setSortBy('popular');
    setSearchQuery('');
  };

  // Filtered Products Calculation
  const filteredProducts = catalogProducts
    .filter(product => {
      // Category filter
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      // Type filter
      if (selectedType !== 'all' && product.type !== selectedType) {
        return false;
      }
      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          product.title.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'low-high') return a.price - b.price;
      if (sortBy === 'high-low') return b.price - a.price;
      return 0; // Default popular
    });

  const getCategoryLabel = (catId: string) => {
    const found = categories.find(c => c.id === catId);
    return found ? found.label : 'OTC';
  };

  const { colors } = useAppTheme();

  if (loading) {
    return (
      <PaperProvider theme={theme}>
        <View style={[styles.container, { backgroundColor: colors.background, paddingBottom: insets.bottom }]}>
          {/* Custom Appbar Header */}
          <View style={[styles.customHeader, { paddingTop: insets.top, height: 56 + insets.top }]}>
            <View style={styles.headerContent}>
              <IconButton
                icon="arrow-left"
                iconColor="#ffffff"
                size={24}
                onPress={() => navigation.navigate('Home')}
                style={styles.backBtn}
              />
              <PaperText style={styles.headerTitle}>OTC Medicines</PaperText>
              <View style={{ flex: 1 }} />
            </View>
          </View>
          <OTCSkeleton />
        </View>
      </PaperProvider>
    );
  }

  return (
    <PaperProvider theme={theme}>
      <View style={[styles.container, { backgroundColor: colors.background, paddingBottom: insets.bottom }]}>
        {/* Custom Appbar Header */}
        <View style={[styles.customHeader, { paddingTop: insets.top, height: 56 + insets.top }]}>
          <View style={styles.headerContent}>
            <IconButton
              icon="arrow-left"
              iconColor="#ffffff"
              size={24}
              onPress={() => navigation.navigate('Home')}
              style={styles.backBtn}
            />
            <PaperText style={styles.headerTitle}>OTC Medicines</PaperText>
            <View style={{ flex: 1 }} />
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => navigation.navigate('Cart')}
              style={styles.cartIconWrapper}
            >
              <IconButton
                icon="cart-outline"
                iconColor="#ffffff"
                size={24}
                style={styles.cartIconBtn}
                pointerEvents="none"
              />
              {totalItems > 0 && <Badge style={styles.cartBadge}>{totalItems}</Badge>}
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Catalogue Title Section */}
          <View style={styles.catalogueHeader}>
            <View style={styles.blueBlob} />
            <View style={styles.yellowBlob} />
            <View style={styles.mixBlob} />
            <View style={styles.glassLayer} />
            <Image
              source={require('../../assest/images/medicine_banner.png')}
              style={styles.bannerIllustration}
            />

            <View style={styles.catalogueContent}>
              <View style={styles.catalogueTag}>
                <PaperText style={styles.catalogueTagText}>CATALOGUE</PaperText>
              </View>
              <PaperText style={styles.catalogueTitle} numberOfLines={2}>Focused care shelves.</PaperText>

              {/* Active Filters Row */}
              <View style={styles.activeFiltersRow}>
                <View style={styles.resultsBadge}>
                  <PaperText style={styles.resultsBadgeText}>{filteredProducts.length} results</PaperText>
                </View>
                {selectedCategory !== 'all' && (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.filterChip}
                    onPress={() => setSelectedCategory('all')}
                  >
                    <PaperText style={styles.filterChipText}>{getCategoryLabel(selectedCategory)}</PaperText>
                    <IconButton icon="close" iconColor="#ffffff" size={10} style={styles.filterChipClose} />
                  </TouchableOpacity>
                )}
              </View>

              <View style={styles.searchFilterRow}>
                <View style={styles.searchBox}>
                  <IconButton icon="magnify" iconColor="#0878be" size={20} style={styles.searchMagnifyIcon} />
                  <TextInput
                    placeholder="Search products, brands, categories..."
                    placeholderTextColor="#9a9aae"
                    style={styles.searchInput}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                  />
                </View>
                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.filterBtn}
                  onPress={() => setIsFilterModalOpen(true)}
                >
                  <IconButton icon="filter-variant" iconColor="#0878be" size={18} style={{ margin: 0 }} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Horizontal Category Pill List */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryPillsScroll}
          >
            {categories.map(cat => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryPill,
                  selectedCategory === cat.id && styles.categoryPillActive,
                ]}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <PaperText
                  style={[
                    styles.categoryPillText,
                    selectedCategory === cat.id && styles.categoryPillTextActive,
                  ]}
                >
                  {cat.label}
                </PaperText>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Product Grid */}
          <View style={styles.productGrid}>
            {filteredProducts.map(product => {
              const isWishlisted = isProductLiked(product);
              return (
                <Card key={product.id} style={styles.productCard} mode="contained">
                  {/* Discount & Wishlist Row */}
                  <View style={styles.cardTopRow}>
                    <View style={styles.discountBadge}>
                      <PaperText style={styles.discountBadgeText}>{product.discount}</PaperText>
                    </View>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => toggleWishlist(product)}
                      style={styles.wishlistBtn}
                    >
                      <IconButton
                        icon={isWishlisted ? 'heart' : 'heart-outline'}
                        iconColor={isWishlisted ? '#ff4f4f' : '#8a97aa'}
                        size={18}
                        style={{ margin: 0 }}
                      />
                    </TouchableOpacity>
                  </View>

                  {/* Image — tappable for quick view */}
                  <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => handleQuickView(product)}
                    style={styles.productImageWrapper}
                  >
                    <Image source={typeof product.image === 'string' ? { uri: product.image } : product.image} style={styles.productImage} />
                  </TouchableOpacity>

                  {/* Availability Badge */}
                  {!product.inStock && (
                    <View style={styles.availabilityPill}>
                      <PaperText style={styles.availabilityText}>Currently unavailable</PaperText>
                    </View>
                  )}

                  {/* Product Details — plain View */}
                  <View style={styles.productDetails}>
                    <PaperText style={styles.productTitle} numberOfLines={2}>
                      {product.title}
                    </PaperText>
                    <PaperText style={styles.brandText}>{product.brand}</PaperText>

                    <View style={styles.ratingInfoRow}>
                      <View style={styles.ratingBox}>
                        <PaperText style={styles.ratingText}>★ {product.rating}</PaperText>
                      </View>
                      <View style={styles.sizePill}>
                        <PaperText style={styles.sizePillText}>{product.packSize}</PaperText>
                      </View>
                    </View>

                    {/* Price + Add/Stepper in same row */}
                    <View style={styles.priceAddRow}>
                      <View style={{ flex: 1 }}>
                        <PaperText style={styles.priceValue}>Rs. {product.price}</PaperText>
                        <PaperText style={styles.mrpValue}>Rs. {product.mrp}</PaperText>
                      </View>
                      {product.inStock && (
                        getLocalQty(product) > 0 ? (
                          <View style={styles.pillStepper}>
                            <TouchableOpacity
                              activeOpacity={0.8}
                              style={styles.pillBtn}
                              onPress={() => handleDecrement(product)}
                            >
                              <Text style={styles.pillBtnText}>−</Text>
                            </TouchableOpacity>
                            <Text style={styles.pillQtyText}>{getLocalQty(product)}</Text>
                            <TouchableOpacity
                              activeOpacity={0.8}
                              style={styles.pillBtn}
                              onPress={() => handleIncrement(product)}
                            >
                              <Text style={styles.pillBtnText}>+</Text>
                            </TouchableOpacity>
                          </View>
                        ) : (
                          <TouchableOpacity
                            activeOpacity={0.85}
                            style={styles.circleAddBtn}
                            onPress={() => handleAddToCart(product)}
                          >
                            <Text style={styles.circleAddBtnText}>+</Text>
                          </TouchableOpacity>
                        )
                      )}
                    </View>
                  </View>

                  {/* Quick View Button */}
                  <TouchableOpacity
                    activeOpacity={0.85}
                    style={styles.quickViewActionBtn}
                    onPress={() => handleQuickView(product)}
                  >
                    <IconButton icon="book-open-outline" iconColor="#0878be" size={14} style={styles.quickViewActionIcon} />
                    <PaperText style={styles.quickViewActionText}>Quick view</PaperText>
                  </TouchableOpacity>
                </Card>
              );
            })}
          </View>
        </ScrollView>

        {/* Filters Bottom-Sheet Modal */}
        <Modal
          visible={isFilterModalOpen}
          transparent
          animationType="slide"
          onRequestClose={() => setIsFilterModalOpen(false)}
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity
              style={styles.modalBackdrop}
              activeOpacity={1}
              onPress={() => setIsFilterModalOpen(false)}
            />
            <View style={styles.filterSheet}>
              {/* Sheet Header */}
              <View style={styles.sheetHeader}>
                <PaperText style={styles.sheetTitle}>Filters</PaperText>
                <TouchableOpacity onPress={clearAllFilters}>
                  <PaperText style={styles.clearAllText}>Clear all</PaperText>
                </TouchableOpacity>
              </View>

              {/* Scrollable Filter Content */}
              <ScrollView showsVerticalScrollIndicator={false} style={styles.sheetScroll}>
                {/* Category List Section */}
                <PaperText style={styles.filterSectionTitle}>CATEGORY</PaperText>
                <View style={styles.filterOptionsGrid}>
                  {categories.map(cat => (
                    <TouchableOpacity
                      key={cat.id}
                      style={[
                        styles.filterOptionCard,
                        selectedCategory === cat.id && styles.filterOptionCardActive,
                      ]}
                      onPress={() => setSelectedCategory(cat.id)}
                    >
                      <PaperText
                        style={[
                          styles.filterOptionText,
                          selectedCategory === cat.id && styles.filterOptionTextActive,
                        ]}
                      >
                        {cat.label}
                      </PaperText>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Type List Section */}
                <PaperText style={styles.filterSectionTitle}>TYPE</PaperText>
                <View style={styles.typeRow}>
                  {['all', 'otc', 'prescription'].map(type => (
                    <TouchableOpacity
                      key={type}
                      style={[
                        styles.typePill,
                        selectedType === type && styles.typePillActive,
                      ]}
                      onPress={() => setSelectedType(type as any)}
                    >
                      <PaperText
                        style={[
                          styles.typePillText,
                          selectedType === type && styles.typePillTextActive,
                        ]}
                      >
                        {type.toUpperCase()}
                      </PaperText>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Sort By List Section */}
                <PaperText style={styles.filterSectionTitle}>SORT BY</PaperText>
                <View style={styles.typeRow}>
                  {[
                    { id: 'popular', label: 'Popular' },
                    { id: 'low-high', label: 'Price: Low to High' },
                    { id: 'high-low', label: 'Price: High to Low' },
                  ].map(sortOpt => (
                    <TouchableOpacity
                      key={sortOpt.id}
                      style={[
                        styles.typePill,
                        sortBy === sortOpt.id && styles.typePillActive,
                      ]}
                      onPress={() => setSortBy(sortOpt.id as any)}
                    >
                      <PaperText
                        style={[
                          styles.typePillText,
                          sortBy === sortOpt.id && styles.typePillTextActive,
                        ]}
                      >
                        {sortOpt.label}
                      </PaperText>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>

              {/* Sheet Actions */}
              <Button
                mode="contained"
                onPress={() => setIsFilterModalOpen(false)}
                style={styles.applyFilterBtn}
                labelStyle={styles.applyFilterBtnLabel}
              >
                Apply Filters
              </Button>
            </View>
          </View>
        </Modal>

        {/* Quick View Modal */}
        <Modal
          visible={isQuickViewOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setIsQuickViewOpen(false)}
        >
          <View style={styles.quickViewOverlay}>
            <TouchableOpacity
              style={styles.quickViewBackdrop}
              activeOpacity={1}
              onPress={() => setIsQuickViewOpen(false)}
            />
            {selectedQuickViewProduct && (
              <Card style={styles.quickViewCard} mode="contained">
                <IconButton
                  icon="close"
                  iconColor="#173b57"
                  size={20}
                  onPress={() => setIsQuickViewOpen(false)}
                  style={styles.quickViewCloseBtn}
                />
                <View style={styles.quickViewImageContainer}>
                  <Image source={typeof selectedQuickViewProduct.image === 'string' ? { uri: selectedQuickViewProduct.image } : selectedQuickViewProduct.image} style={styles.quickViewImage} />
                </View>
                <View style={styles.quickViewContent}>
                  <PaperText style={styles.quickViewTitle}>{selectedQuickViewProduct.title}</PaperText>
                  <PaperText style={styles.quickViewBrand}>{selectedQuickViewProduct.brand} • {selectedQuickViewProduct.packSize}</PaperText>

                  <View style={styles.quickViewRatingRow}>
                    <PaperText style={styles.quickViewRatingText}>★ {selectedQuickViewProduct.rating}</PaperText>
                    <PaperText style={styles.quickViewPrice}>Rs. {selectedQuickViewProduct.price}</PaperText>
                    <PaperText style={styles.quickViewMrp}>Rs. {selectedQuickViewProduct.mrp}</PaperText>
                  </View>

                  <PaperText style={styles.quickViewDescription}>
                    High quality, pharmacist-verified medicine for everyday care. Formulated to provide rapid relief and support healthy recovery.
                  </PaperText>

                  {selectedQuickViewProduct.inStock ? (
                    <Button
                      mode="contained"
                      onPress={() => {
                        addToCart(selectedQuickViewProduct);
                        setIsQuickViewOpen(false);
                        Alert.alert('Added', 'Added to your cart!');
                      }}
                      style={styles.quickViewAddBtn}
                      labelStyle={styles.quickViewAddBtnLabel}
                    >
                      Add to Cart
                    </Button>
                  ) : (
                    <Button mode="contained" disabled style={styles.quickViewAddBtn}>
                      Currently Unavailable
                    </Button>
                  )}
                </View>
              </Card>
            )}
          </View>
        </Modal>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6faff',
  },
  customHeader: {
    backgroundColor: '#0878be',
    elevation: 3,
    shadowColor: '#073c5f',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  headerContent: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  backBtn: {
    margin: 0,
    marginRight: 8,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
  },
  cartIconWrapper: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  cartIconBtn: {
    margin: 0,
  },
  cartBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#f3d900',
    color: '#173b57',
    fontWeight: 'bold',
  },
  scrollContent: {
    paddingBottom: 42,
    paddingTop: 14,
  },
  carouselContainer: {
    marginBottom: 16,
  },
  bannerSlide: {
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    height: 120,
    overflow: 'hidden',
  },
  bannerTextWrap: {
    flex: 1.4,
    justifyContent: 'center',
  },
  bannerTagBox: {
    alignSelf: 'flex-start',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 6,
  },
  bannerTagText: {
    fontSize: 9,
    fontWeight: '900',
  },
  bannerMainTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0f172a',
  },
  bannerSubTitle: {
    fontSize: 11,
    color: '#475569',
    fontWeight: '600',
    marginTop: 2,
  },
  bannerSlideImg: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    flex: 0.6,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#cbd5e1',
  },
  dotActive: {
    backgroundColor: '#0878be',
    width: 16,
  },
  catalogueHeader: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
    borderRadius: 24,
    backgroundColor: '#0878be',
    overflow: 'hidden',
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 6,
  },
  bannerIllustration: {
    position: 'absolute',
    right: -10,
    top: 15,
    width: 140,
    height: 110,
    resizeMode: 'contain',
    opacity: 0.9,
    zIndex: 1,
  },
  blueBlob: {
    position: 'absolute',
    top: -40,
    left: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#ffffff',
    opacity: 0.12,
  },
  yellowBlob: {
    position: 'absolute',
    bottom: -50,
    right: -40,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#f3d900',
    opacity: 0.22,
  },
  mixBlob: {
    position: 'absolute',
    bottom: 20,
    left: 70,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f3d900',
    opacity: 0.08,
  },
  glassLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(8, 120, 190, 0.1)',
  },
  catalogueContent: {
    position: 'relative',
    zIndex: 10,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  catalogueTag: {
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  catalogueTagText: {
    fontSize: 9.5,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 2,
  },
  catalogueTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#ffffff',
    lineHeight: 32,
    marginBottom: 14,
    maxWidth: '65%',
  },
  activeFiltersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  resultsBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  resultsBadgeText: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#ffffff',
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    paddingLeft: 10,
    paddingRight: 2,
    height: 26,
  },
  filterChipText: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#ffffff',
  },
  filterChipClose: {
    margin: 0,
    padding: 0,
  },
  searchFilterRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 22,
    height: 48,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    paddingLeft: 6,
  },
  searchMagnifyIcon: {
    margin: 0,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#173b57',
    height: '100%',
    paddingRight: 16,
  },
  filterBtn: {
    backgroundColor: '#ffffff',
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
    height: 48,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  filterBtnText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '900',
    marginLeft: -2,
  },
  categoryPillsScroll: {
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 14,
    paddingBottom: 4,
  },
  categoryPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2edf5',
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 2,
    elevation: 1,
  },
  categoryPillActive: {
    backgroundColor: '#0878be',
    borderColor: '#0878be',
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  categoryPillText: {
    fontSize: 12,
    color: '#66748a',
    fontWeight: 'bold',
  },
  categoryPillTextActive: {
    color: '#ffffff',
  },
  productGrid: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  productCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 10,
    position: 'relative',
    borderWidth: 1,
    borderColor: '#eef6fc',
    shadowColor: '#0a3054',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 10,
    marginBottom: -24,
    paddingHorizontal: 4,
  },
  discountBadge: {
    backgroundColor: '#f3d900',
    borderRadius: 12,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  discountBadgeText: {
    color: '#173b57',
    fontSize: 9,
    fontWeight: '900',
  },
  wishlistBtn: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#173b57',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  productImageWrapper: {
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 0,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.015)',
    backgroundColor: '#f8fafc',
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 10,
  },
  productImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  availabilityPill: {
    backgroundColor: '#fff1f5',
    borderRadius: 10,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignSelf: 'center',
    marginTop: -34,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ffd4e2',
  },
  availabilityText: {
    color: '#ff4f4f',
    fontSize: 8,
    fontWeight: '900',
    textAlign: 'center',
  },
  productDetails: {
    flex: 1,
  },
  productTitle: {
    fontSize: 12,
    fontWeight: '900',
    color: '#0f1d38',
    marginBottom: 8,
    minHeight: 34,
    lineHeight: 16,
  },
  brandText: {
    fontSize: 10,
    color: '#8a97aa',
    fontWeight: '700',
    marginBottom: 7,
  },
  ratingInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  ratingBox: {
    backgroundColor: '#fff9e6',
    borderWidth: 1,
    borderColor: '#f9eecc',
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  ratingText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#e28c00',
  },
  sizePill: {
    backgroundColor: '#eef8ff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#cfe4f1',
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  sizePillText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#0878be',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  priceAddRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
    flexWrap: 'nowrap',
  },
  priceValue: {
    fontSize: 15,
    fontWeight: '900',
    color: '#0878be',
  },
  mrpValue: {
    fontSize: 11,
    color: '#8a97aa',
    textDecorationLine: 'line-through',
  },
  ctaRow: {
    marginTop: 8,
    gap: 8,
  },
  quickViewActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f7ff',
    borderWidth: 1,
    borderColor: '#cfe3f6',
    borderRadius: 10,
    height: 32,
    marginTop: 8,
  },
  quickViewActionIcon: {
    margin: 0,
    marginRight: -4,
  },
  quickViewActionText: {
    color: '#0878be',
    fontSize: 11.5,
    fontWeight: '900',
  },
  // Floating circle add button — absolute inside imageContainer
  floatAddArea: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    zIndex: 10,
  },
  circleAddBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#0878be',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 5,
  },
  circleAddBtnText: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '900',
    lineHeight: 26,
    marginTop: -2,
  },
  // Pill stepper - same as HomeScreen
  pillStepper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e0faf6',
    borderRadius: 20,
    paddingHorizontal: 3,
    paddingVertical: 3,
    alignSelf: 'flex-end',
    flexShrink: 0,
  },
  pillBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#0878be',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2,
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 5,
  },
  pillBtnText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
    lineHeight: 22,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  pillQtyText: {
    color: '#1565c0',
    fontSize: 14,
    fontWeight: '900',
    minWidth: 24,
    textAlign: 'center',
  },
  addCartBtn: {
    backgroundColor: '#0878be',
    borderRadius: 10,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2,
  },
  addCartBtnText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '900',
  },
  qtyStepper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#eef8ff',
    borderRadius: 10,
    height: 36,
    borderWidth: 1,
    borderColor: '#cfe4f1',
    overflow: 'hidden',
  },
  qtyBtn: {
    width: 40,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0878be',
  },
  qtyBtnText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
  },
  qtyDisplay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyDisplayText: {
    color: '#0878be',
    fontSize: 15,
    fontWeight: '900',
  },
  outOfStockBtn: {
    backgroundColor: '#f1f4f9',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 10,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outOfStockBtnText: {
    color: '#8a97aa',
    fontSize: 12,
    fontWeight: '900',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(23, 59, 87, 0.4)',
  },
  modalBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  filterSheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '75%',
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#173b57',
  },
  clearAllText: {
    fontSize: 13,
    color: '#ff4f4f',
    fontWeight: '700',
  },
  sheetScroll: {
    marginBottom: 20,
  },
  filterSectionTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#8a97aa',
    letterSpacing: 1,
    marginBottom: 10,
    marginTop: 14,
  },
  filterOptionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterOptionCard: {
    backgroundColor: '#f6faff',
    borderWidth: 1.5,
    borderColor: '#e5eff7',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  filterOptionCardActive: {
    borderColor: '#0878be',
    backgroundColor: '#e8f7ff',
  },
  filterOptionText: {
    fontSize: 12,
    color: '#173b57',
    fontWeight: 'bold',
  },
  filterOptionTextActive: {
    color: '#0878be',
  },
  typeRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  typePill: {
    backgroundColor: '#f6faff',
    borderWidth: 1.5,
    borderColor: '#e5eff7',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  typePillActive: {
    backgroundColor: '#0878be',
    borderColor: '#0878be',
  },
  typePillText: {
    fontSize: 11,
    color: '#173b57',
    fontWeight: '900',
  },
  typePillTextActive: {
    color: '#ffffff',
  },
  applyFilterBtn: {
    backgroundColor: '#0878be',
    borderRadius: 12,
    height: 46,
    justifyContent: 'center',
  },
  applyFilterBtnLabel: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '900',
  },
  quickViewOverlay: {
    flex: 1,
    backgroundColor: 'rgba(23, 59, 87, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  quickViewBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  quickViewCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    width: '100%',
    maxWidth: 340,
    padding: 16,
    position: 'relative',
    shadowColor: '#173b57',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 14,
    elevation: 8,
  },
  quickViewCloseBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 10,
    margin: 0,
  },
  quickViewImageContainer: {
    height: 140,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    backgroundColor: '#f8fafc',
  },
  quickViewImage: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
  },
  quickViewContent: {
    gap: 4,
  },
  quickViewTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#173b57',
  },
  quickViewBrand: {
    fontSize: 11,
    color: '#8a97aa',
    marginBottom: 6,
  },
  quickViewRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  quickViewRatingText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#e28c00',
    backgroundColor: '#fff9e6',
    borderWidth: 1,
    borderColor: '#f9eecc',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  quickViewPrice: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0878be',
    marginLeft: 'auto',
  },
  quickViewMrp: {
    fontSize: 13,
    color: '#8a97aa',
    textDecorationLine: 'line-through',
  },
  quickViewDescription: {
    fontSize: 12,
    color: '#66748a',
    lineHeight: 18,
    marginBottom: 16,
  },
  quickViewAddBtn: {
    borderRadius: 12,
    height: 44,
    justifyContent: 'center',
    backgroundColor: '#0878be',
  },
  quickViewAddBtnLabel: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '900',
  },
});
