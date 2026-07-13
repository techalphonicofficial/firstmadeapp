import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Appbar,
  Button,
  Card,
  IconButton,
  MD3LightTheme as DefaultTheme,
  PaperProvider,
  Text as PaperText,
} from 'react-native-paper';
import { useCart } from '../../context/CartContext';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#1565c0',
    secondary: '#c8f135',
  },
};

export default function WishlistScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { wishlist, toggleWishlist, addToCart } = useCart();

  return (
    <PaperProvider theme={theme}>
      <View style={[styles.container, { paddingBottom: insets.bottom }]}>
        <Appbar.Header style={styles.header}>
          <Appbar.BackAction
            color="#ffffff"
            onPress={() => navigation.navigate('Home')}
          />
          <Appbar.Content title="My Wishlist" titleStyle={styles.headerTitle} />
        </Appbar.Header>

        {wishlist.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconBg}>
              <IconButton
                icon="heart-outline"
                iconColor="#ff4f4f"
                size={80}
                style={styles.emptyIcon}
              />
            </View>
            <PaperText style={styles.emptyTitle}>Your Wishlist is Empty</PaperText>
            <PaperText style={styles.emptySubtitle}>
              Tap the heart icon on any product to save it to your wishlist and shop it later.
            </PaperText>
            <Button
              mode="contained"
              style={styles.shopNowBtn}
              labelStyle={styles.shopNowLabel}
              onPress={() => navigation.navigate('Home')}
            >
              Explore Products
            </Button>
          </View>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            <PaperText style={styles.sectionTitle}>Favorited Items ({wishlist.length})</PaperText>
            <View style={styles.productGrid}>
              {wishlist.map((item) => (
                <Card key={item.id || item.title} style={styles.productCard} mode="contained">
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => toggleWishlist(item)}
                    style={styles.wishlistIconBtn}
                  >
                    <IconButton
                      icon="heart"
                      iconColor="#ff4f4f"
                      size={18}
                      style={{ margin: 0 }}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => navigation.navigate('ProductDetails', { product: item })}
                  >
                    <View style={styles.productImageWrapper}>
                      <Image
                        source={typeof item.image === 'string' ? { uri: item.image } : item.image || require('../../assest/images/medicine_banner.png')}
                        style={styles.productImage}
                      />
                    </View>
                  </TouchableOpacity>

                  <View style={styles.productDetails}>
                    <TouchableOpacity
                      activeOpacity={0.9}
                      onPress={() => navigation.navigate('ProductDetails', { product: item })}
                    >
                      <PaperText style={styles.productTitle} numberOfLines={2}>
                        {item.title}
                      </PaperText>
                    </TouchableOpacity>
                    {!!(item.brand || item.meta) && (
                      <PaperText style={styles.brandText}>
                        {item.brand || item.meta}
                      </PaperText>
                    )}
                    <View style={styles.priceCartRow}>
                      <PaperText style={styles.priceValue}>
                        Rs. {item.price}
                      </PaperText>
                      <TouchableOpacity
                        activeOpacity={0.85}
                        style={styles.addCartIconBtn}
                        onPress={() => addToCart(item)}
                      >
                        <Text style={styles.addCartIconText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </Card>
              ))}
            </View>
          </ScrollView>
        )}
      </View>
    </PaperProvider>
  );

  function AlertSuccess() {
    // unused
  }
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
    shadowOpacity: 0.14,
    shadowRadius: 7,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    backgroundColor: '#f6faff',
  },
  emptyIconBg: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 1.5,
    borderColor: '#ffd4d4',
    elevation: 4,
    shadowColor: '#ff4f4f',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  emptyIcon: {
    margin: 0,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#173b57',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#66748a',
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 28,
  },
  shopNowBtn: {
    borderRadius: 12,
    backgroundColor: '#0878be',
    paddingHorizontal: 20,
    paddingVertical: 4,
  },
  shopNowLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#173b57',
    marginBottom: 16,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  productCard: {
    width: '47%',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#cfe4f1',
    padding: 8,
    position: 'relative',
    shadowColor: '#0a426e',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  wishlistIconBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    zIndex: 10,
    backgroundColor: '#ffffff',
    borderRadius: 15,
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
    height: 115,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    borderRadius: 10,
    backgroundColor: '#f4fbff',
  },
  productImage: {
    width: 95,
    height: 95,
    resizeMode: 'contain',
  },
  productDetails: {
    flex: 1,
    paddingHorizontal: 4,
  },
  productTitle: {
    fontSize: 12.5,
    fontWeight: '900',
    color: '#0f1d38',
    marginBottom: 4,
    minHeight: 34,
    lineHeight: 16,
  },
  brandText: {
    fontSize: 10,
    color: '#8a97aa',
    fontWeight: '700',
    marginBottom: 6,
  },
  priceValue: {
    fontSize: 14.5,
    fontWeight: '900',
    color: '#0878be',
  },
  priceCartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  addCartIconBtn: {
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
  addCartIconText: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '900',
    lineHeight: 26,
    marginTop: -2,
  },
});
