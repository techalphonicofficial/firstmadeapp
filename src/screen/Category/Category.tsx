import React, { useState, useEffect } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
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
import { useCart } from '../../context/CartContext';
import { CategorySkeleton } from '../../components/Skeleton';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0878be',
    secondary: '#c8f135',
  },
};

const categoriesList = [
  { id: 'all', label: 'All Products', image: require('../../assest/images/firstmed-logo.png'), color: '#0878be' },
  { id: 'otc', label: 'OTC Medicines', image: require('../../assest/images/fig0060_1_nov_23.webp'), color: '#ff6b6b' },
  { id: 'prescription', label: 'Prescription', image: require('../../assest/images/APT0077_1-JULY23_1.webp'), color: '#2ec4b6' },
  { id: 'personal_care', label: 'Personal Care', image: require('../../assest/images/skincare_haircare.jpg'), color: '#ff007f' },
  { id: 'wellness', label: 'Wellness', image: require('../../assest/images/vitamins_minerals.jpg'), color: '#4361ee' },
  { id: 'pet_care', label: 'Pet Care', image: require('../../assest/images/images.jpg'), color: '#b5838d' },
];

const catalogProducts = [
  {
    id: 'otc-1',
    title: 'Crocin Advance 500mg',
    meta: '15 Tablets',
    price: 48,
    category: 'otc',
    color: '#eef8fc',
    image: require('../../assest/images/fig0060_1_nov_23.webp'),
  },
  {
    id: 'otc-2',
    title: 'Amoxicillin 500mg',
    meta: '10 Tablets',
    price: 129,
    category: 'prescription',
    color: '#fff9e6',
    image: require('../../assest/images/APT0077_1-JULY23_1.webp'),
  },
  {
    id: 'otc-3',
    title: 'Paracetamol 650mg',
    meta: '15 Tablets',
    price: 30,
    category: 'otc',
    color: '#eefcf5',
    image: require('../../assest/images/paracetamol_650mg.webp'),
  },
  {
    id: 'pc-1',
    title: 'Himalaya Purifying Face Wash',
    meta: '150ml',
    price: 180,
    category: 'personal_care',
    color: '#eef8fc',
    image: require('../../assest/images/HIM0493_1-JULY23_1.jpg'),
  },
  {
    id: 'pc-2',
    title: 'Dettol Liquid Handwash',
    meta: '200ml',
    price: 99,
    category: 'personal_care',
    color: '#f5f0fa',
    image: require('../../assest/images/SEB0143_1-AUG23_1.jpg'),
  },
  {
    id: 'pc-3',
    title: 'Nivea Soft Cream',
    meta: '100ml',
    price: 240,
    category: 'personal_care',
    color: '#eefcf5',
    image: require('../../assest/images/cer0008_jun_3rd_1_.webp'),
  },
  {
    id: 'well-1',
    title: 'Vitamin C Chewable',
    meta: '30 Tablets',
    price: 75,
    category: 'wellness',
    color: '#eefcf5',
    image: require('../../assest/images/ISO0009_1-AUG23_1.webp'),
  },
  {
    id: 'well-2',
    title: 'Zincovit Tablets',
    meta: '15 Tablets',
    price: 110,
    category: 'wellness',
    color: '#fff9e6',
    image: require('../../assest/images/APT0077_1-JULY23_1.webp'),
  },
  {
    id: 'pet-1',
    title: 'Dog Flea Shampoo',
    meta: '200ml',
    price: 350,
    category: 'pet_care',
    color: '#fdf3f5',
    image: require('../../assest/images/health_monitors.jpg'),
  },
  {
    id: 'pet-2',
    title: 'Pet Multivitamin',
    meta: '30 Tablets',
    price: 290,
    category: 'pet_care',
    color: '#eef8fc',
    image: require('../../assest/images/health_monitors.jpg'),
  },
];

export default function CategoryScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { addToCart, removeFromCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [productQty, setProductQty] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const getQty = (id: string) => productQty[id] || 0;

  const handleAdd = (product: any) => {
    addToCart(product);
    setProductQty(prev => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
  };

  const handleIncrement = (product: any) => {
    addToCart(product);
    setProductQty(prev => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
  };

  const handleDecrement = (product: any) => {
    const current = productQty[product.id] || 0;
    if (current <= 1) {
      removeFromCart(product.id);
      setProductQty(prev => ({ ...prev, [product.id]: 0 }));
    } else {
      removeFromCart(product.id);
      setProductQty(prev => ({ ...prev, [product.id]: current - 1 }));
    }
  };

  const filteredProducts = selectedCategory === 'all'
    ? catalogProducts
    : catalogProducts.filter((p) => p.category === selectedCategory);

  if (loading) {
    return (
      <PaperProvider theme={theme}>
        <View style={[styles.container, { paddingBottom: insets.bottom }]}>
          <Appbar.Header style={styles.header}>
            <Appbar.BackAction
              color="#ffffff"
              onPress={() => navigation.navigate('Home')}
            />
            <Appbar.Content title="Categories" titleStyle={styles.headerTitle} />
          </Appbar.Header>
          <CategorySkeleton />
        </View>
      </PaperProvider>
    );
  }

  return (
    <PaperProvider theme={theme}>
      <View style={[styles.container, { paddingBottom: insets.bottom }]}>
        <Appbar.Header style={styles.header}>
          <Appbar.BackAction
            color="#ffffff"
            onPress={() => navigation.navigate('Home')}
          />
          <Appbar.Content title="Categories" titleStyle={styles.headerTitle} />
        </Appbar.Header>

        <View style={styles.mainLayout}>
          {/* Left Sidebar Pane */}
          <View style={styles.sidebar}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {categoriesList.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    activeOpacity={0.8}
                    onPress={() => setSelectedCategory(cat.id)}
                    style={[
                      styles.sidebarItem,
                      isActive && styles.sidebarItemActive,
                    ]}
                  >
                    {isActive && <View style={[styles.activeIndicator, { backgroundColor: cat.color }]} />}
                    <View style={[
                      styles.sidebarImageContainer,
                      isActive && { borderColor: cat.color, borderWidth: 1.5 }
                    ]}>
                      <Image
                        source={cat.image}
                        style={styles.sidebarImage}
                        resizeMode="cover"
                      />
                    </View>
                    <PaperText
                      style={[
                        styles.sidebarLabel,
                        isActive && { color: cat.color, fontWeight: '800' },
                      ]}
                    >
                      {cat.label}
                    </PaperText>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Right Products Pane */}
          <View style={styles.productsPane}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.productsScrollContent}
            >
              <PaperText style={styles.sectionHeaderTitle}>
                {categoriesList.find((c) => c.id === selectedCategory)?.label} ({filteredProducts.length})
              </PaperText>

              <View style={styles.productsGrid}>
                {filteredProducts.map((product) => (
                  <View key={product.id} style={styles.productCard}>
                    <TouchableOpacity
                      activeOpacity={0.9}
                      onPress={() => navigation.navigate('ProductDetails', { product })}
                    >
                      <View style={styles.productImageWrapper}>
                        <Image
                          source={typeof product.image === 'string' ? { uri: product.image } : product.image || require('../../assest/images/medicine_banner.png')}
                          style={styles.productImage}
                          resizeMode="contain"
                        />
                      </View>
                    </TouchableOpacity>

                    <View style={styles.productDetails}>
                      <TouchableOpacity
                        activeOpacity={0.9}
                        onPress={() => navigation.navigate('ProductDetails', { product })}
                      >
                        <PaperText style={styles.productTitle} numberOfLines={2}>
                          {product.title}
                        </PaperText>
                      </TouchableOpacity>
                      {!!product.meta && (
                        <PaperText style={styles.brandText}>
                          {product.meta}
                        </PaperText>
                      )}
                      <View style={styles.priceAddRow}>
                        <PaperText style={styles.priceValue}>
                          Rs. {product.price}
                        </PaperText>
                        {getQty(product.id) > 0 ? (
                          <View style={styles.pillStepper}>
                            <TouchableOpacity
                              activeOpacity={0.8}
                              style={styles.pillBtn}
                              onPress={() => handleDecrement(product)}
                            >
                              <Text style={styles.pillBtnText}>−</Text>
                            </TouchableOpacity>
                            <Text style={styles.pillQtyText}>{getQty(product.id)}</Text>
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
                            activeOpacity={0.8}
                            style={styles.addCartBtn}
                            onPress={() => handleAdd(product)}
                          >
                            <Text style={styles.addCartBtnText}>+ ADD</Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            </ScrollView>
          </View>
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
    elevation: 4,
    shadowColor: '#073c5f',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  mainLayout: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: '26%',
    backgroundColor: '#f1f5f9',
    borderRightWidth: 1,
    borderRightColor: '#e2e8f0',
  },
  sidebarItem: {
    paddingVertical: 16,
    paddingHorizontal: 6,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sidebarItemActive: {
    backgroundColor: '#ffffff',
  },
  sidebarImageContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 4,
  },
  sidebarImage: {
    width: '100%',
    height: '100%',
  },
  activeIndicator: {
    position: 'absolute',
    left: 0,
    top: 10,
    bottom: 10,
    width: 4,
    backgroundColor: '#0878be',
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
  },
  sidebarLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 14,
    marginTop: 2,
  },
  productsPane: {
    width: '74%',
    backgroundColor: '#f8fafc',
  },
  productsScrollContent: {
    padding: 12,
    paddingBottom: 24,
  },
  sectionHeaderTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1e293b',
    marginBottom: 12.5,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  productCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 8,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1.5,
  },
  productImageWrapper: {
    height: 105,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    borderRadius: 12,
  },
  productImage: {
    width: 92,
    height: 92,
    resizeMode: 'contain',
  },
  productDetails: {
    flex: 1,
    paddingHorizontal: 2,
  },
  productTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 2,
    minHeight: 36,
    lineHeight: 16,
  },
  brandText: {
    fontSize: 10,
    color: '#64748b',
    fontWeight: '600',
    marginBottom: 6,
  },
  priceValue: {
    fontSize: 13,
    fontWeight: '900',
    color: '#0f172a',
  },
  priceAddRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  addCartBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1.5,
    borderColor: '#0878be',
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  addCartBtnText: {
    color: '#0878be',
    fontSize: 10,
    fontWeight: '900',
  },
  pillStepper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0878be',
    borderRadius: 20,
    height: 28,
    paddingHorizontal: 6,
  },
  pillBtn: {
    paddingHorizontal: 6,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 16,
  },
  pillQtyText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '800',
    paddingHorizontal: 6,
    textAlign: 'center',
  },
});
