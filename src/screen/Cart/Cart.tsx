import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
  TextInput,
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
    primary: '#0878be',
    secondary: '#f3d900',
  },
};

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalAmount,
    totalItems,
    wishlist,
    toggleWishlist,
    addToCart,
  } = useCart();

  const [checkoutStep, setCheckoutStep] = useState(false);

  // Delivery details form states
  const [name, setName] = useState('swati mishra');
  const [mobile, setMobile] = useState('06307234318');
  const [house, setHouse] = useState('');
  const [road, setRoad] = useState('');
  const [landmark, setLandmark] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');

  const deliveryCharge = totalAmount > 500 ? 0 : 40;
  const promoDiscount = totalAmount > 300 ? 50 : 0;
  const grandTotal = totalAmount + deliveryCharge - promoDiscount;

  const handleUseCurrentLocation = () => {
    setHouse('Flat 402, Building A');
    setRoad('Raj Nagar Extension');
    setLandmark('Near Central Park');
    setCity('Ghaziabad');
    setState('Uttar Pradesh');
    setPincode('201012');
  };

  const handleCheckout = () => {
    if (!name.trim() || !mobile.trim()) {
      Alert.alert('Required Fields', 'Please enter your Name and Mobile number.');
      return;
    }
    Alert.alert(
      'Order Placed!',
      `Thank you for your order of Rs. ${grandTotal.toFixed(2)}. Your medicine will reach you in 90 minutes!`,
      [
        {
          text: 'OK',
          onPress: () => {
            clearCart();
            setCheckoutStep(false);
            navigation.navigate('Home');
          },
        },
      ]
    );
  };

  return (
    <PaperProvider theme={theme}>
      <View style={styles.container}>
        <Appbar.Header style={styles.header}>
          <Appbar.BackAction
            color="#ffffff"
            onPress={() => {
              if (checkoutStep) {
                setCheckoutStep(false);
              } else {
                navigation.navigate('Home');
              }
            }}
          />
          <Appbar.Content title={checkoutStep ? "Checkout" : "My Cart"} titleStyle={styles.headerTitle} />
          {!checkoutStep && cartItems.length > 0 && (
            <Button
              textColor="#ffffff"
              onPress={() => {
                Alert.alert(
                  'Clear Cart',
                  'Are you sure you want to remove all items from your cart?',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Clear', style: 'destructive', onPress: clearCart },
                  ]
                );
              }}
              labelStyle={styles.clearBtnText}
            >
              Clear All
            </Button>
          )}
        </Appbar.Header>

        {cartItems.length === 0 ? (
          <ScrollView contentContainerStyle={styles.emptyScrollContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconBg}>
                <Image
                  source={{ uri: 'https://img.icons8.com/fluency/180/shopping-cart.png' }}
                  style={styles.emptyImage}
                />
              </View>
              <PaperText style={styles.emptyTitle}>Your Cart is Empty</PaperText>
              <PaperText style={styles.emptySubtitle}>
                Looks like you haven't added any medicines yet. Explore our OTC shelf to get started.
              </PaperText>
              <Button
                mode="contained"
                style={styles.shopNowBtn}
                labelStyle={styles.shopNowLabel}
                onPress={() => navigation.navigate('Home')}
              >
                Shop Medicines
              </Button>

              {wishlist.length > 0 && (
                <View style={styles.wishlistSectionContainer}>
                  <PaperText style={styles.wishlistSectionTitle}>From Your Wishlist</PaperText>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.wishlistScroll}>
                    {wishlist.map((item) => (
                      <Card key={item.id || item.title} style={styles.wishlistCard} mode="contained">
                        <View style={styles.wishlistCardImageContainer}>
                          <Image
                            source={typeof item.image === 'string' ? { uri: item.image } : item.image || require('../../assest/images/medicine_banner.png')}
                            style={styles.wishlistCardImage}
                          />
                        </View>
                        <PaperText style={styles.wishlistCardTitle} numberOfLines={1}>{item.title}</PaperText>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginTop: 6, paddingHorizontal: 2 }}>
                          <PaperText style={styles.wishlistCardPrice}>Rs. {item.price}</PaperText>
                          <TouchableOpacity
                            activeOpacity={0.8}
                            style={styles.plusIconBtn}
                            onPress={() => {
                              addToCart(item);
                              toggleWishlist(item);
                            }}
                          >
                            <PaperText style={styles.plusIconText}>+</PaperText>
                          </TouchableOpacity>
                        </View>
                      </Card>
                    ))}
                  </ScrollView>
                </View>
              )}
            </View>
          </ScrollView>
        ) : (
          <View style={{ flex: 1 }}>
            {!checkoutStep ? (
              <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.addressBar}>
                  <Image
                    source={{ uri: 'https://img.icons8.com/fluency/48/marker.png' }}
                    style={styles.addressIcon}
                  />
                  <View style={styles.addressTextContainer}>
                    <PaperText style={styles.addressLabel}>Delivering to</PaperText>
                    <PaperText style={styles.addressText}>Ghaziabad, UP - 201012</PaperText>
                  </View>
                </View>

                <View style={styles.itemsContainer}>
                  <PaperText style={styles.sectionTitle}>Cart Items ({totalItems})</PaperText>
                  {cartItems.map((item) => (
                    <Card key={item.id} style={styles.itemCard} mode="contained">
                      <View style={styles.cardRow}>
                        <View style={styles.imageContainer}>
                          <Image
                            source={typeof item.image === 'string' ? { uri: item.image } : item.image || require('../../assest/images/medicine_banner.png')}
                            style={styles.itemImage}
                          />
                        </View>
                        <View style={styles.detailsContainer}>
                          <PaperText style={styles.itemTitle} numberOfLines={2}>
                            {item.title}
                          </PaperText>
                          {!!item.desc && (
                            <PaperText style={styles.itemDesc} numberOfLines={1}>
                              {item.desc}
                            </PaperText>
                          )}
                          {(!!item.rating || !!item.discount) && (
                            <View style={styles.itemMetaRow}>
                              {!!item.rating && (
                                <PaperText style={styles.itemMetaText}>Rating {item.rating}</PaperText>
                              )}
                              {!!item.discount && (
                                <PaperText style={styles.itemDiscount}>{item.discount}</PaperText>
                              )}
                            </View>
                          )}
                          <View style={styles.itemPriceRow}>
                            <PaperText style={styles.itemPrice}>Rs. {item.price}</PaperText>
                            {!!item.mrp && (
                              <PaperText style={styles.itemMrp}>Rs. {item.mrp}</PaperText>
                            )}
                          </View>
                        </View>
                        <View style={styles.actionsContainer}>
                          <IconButton
                            icon="delete-outline"
                            iconColor="#ff5722"
                            size={20}
                            onPress={() => removeFromCart(item.id)}
                            style={styles.deleteBtn}
                          />
                          <View style={styles.quantitySelector}>
                            <TouchableOpacity
                              onPress={() => updateQuantity(item.id, item.quantity - 1)}
                              style={styles.quantityBtn}
                            >
                              <PaperText style={styles.quantityBtnText}>-</PaperText>
                            </TouchableOpacity>
                            <PaperText style={styles.quantityValue}>{item.quantity}</PaperText>
                            <TouchableOpacity
                              onPress={() => updateQuantity(item.id, item.quantity + 1)}
                              style={styles.quantityBtn}
                            >
                              <PaperText style={styles.quantityBtnText}>+</PaperText>
                            </TouchableOpacity>
                          </View>
                        </View>
                      </View>
                    </Card>
                  ))}
                </View>

                {wishlist.length > 0 && (
                  <View style={styles.wishlistCartSectionContainer}>
                    <PaperText style={styles.sectionTitle}>From Your Wishlist</PaperText>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.wishlistScroll}>
                      {wishlist.map((item) => (
                        <Card key={item.id || item.title} style={styles.wishlistCard} mode="contained">
                          <View style={styles.wishlistCardImageContainer}>
                            <Image
                              source={typeof item.image === 'string' ? { uri: item.image } : item.image || require('../../assest/images/medicine_banner.png')}
                              style={styles.wishlistCardImage}
                            />
                          </View>
                          <PaperText style={styles.wishlistCardTitle} numberOfLines={1}>{item.title}</PaperText>
                          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginTop: 6, paddingHorizontal: 2 }}>
                            <PaperText style={styles.wishlistCardPrice}>Rs. {item.price}</PaperText>
                            <TouchableOpacity
                              activeOpacity={0.8}
                              style={styles.plusIconBtn}
                              onPress={() => {
                                addToCart(item);
                                toggleWishlist(item);
                              }}
                            >
                              <PaperText style={styles.plusIconText}>+</PaperText>
                            </TouchableOpacity>
                          </View>
                        </Card>
                      ))}
                    </ScrollView>
                  </View>
                )}

                <View style={styles.billDetailsCard}>
                  <PaperText style={styles.sectionTitle}>Bill Details</PaperText>
                  <View style={styles.billRow}>
                    <PaperText style={styles.billLabel}>Items Total</PaperText>
                    <PaperText style={styles.billValue}>Rs. {totalAmount}</PaperText>
                  </View>
                  <View style={styles.billRow}>
                    <PaperText style={styles.billLabel}>Delivery Charges</PaperText>
                    <PaperText style={[styles.billValue, deliveryCharge === 0 && styles.freeText]}>
                      {deliveryCharge === 0 ? 'FREE' : `Rs. ${deliveryCharge}`}
                    </PaperText>
                  </View>
                  {promoDiscount > 0 && (
                    <View style={styles.billRow}>
                      <PaperText style={styles.billLabel}>Promo Discount</PaperText>
                      <PaperText style={[styles.billValue, styles.discountText]}>
                        - Rs. {promoDiscount}
                      </PaperText>
                    </View>
                  )}
                  <View style={styles.divider} />
                  <View style={[styles.billRow, styles.totalRow]}>
                    <PaperText style={styles.totalLabel}>To Pay</PaperText>
                    <PaperText style={styles.totalValue}>Rs. {grandTotal}</PaperText>
                  </View>
                </View>

                <View style={styles.safetyCard}>
                  <Image
                    source={{ uri: 'https://img.icons8.com/fluency/48/shield.png' }}
                    style={styles.safetyIcon}
                  />
                  <PaperText style={styles.safetyText}>
                    Safe and secure payments. 100% Authentic products guaranteed.
                  </PaperText>
                </View>
              </ScrollView>
            ) : (
              <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.checkoutForm}>
                  <PaperText style={styles.checkoutSubTitle}>CHECKOUT</PaperText>
                  <PaperText style={styles.checkoutMainTitle}>Delivery details</PaperText>

                  <PaperText style={styles.inputLabel}>Full name</PaperText>
                  <TextInput
                    style={styles.textInput}
                    value={name}
                    onChangeText={setName}
                    placeholder="Enter full name"
                    placeholderTextColor="#a0abba"
                  />

                  <PaperText style={styles.inputLabel}>Mobile number</PaperText>
                  <TextInput
                    style={styles.textInput}
                    value={mobile}
                    onChangeText={setMobile}
                    keyboardType="phone-pad"
                    placeholder="Enter mobile number"
                    placeholderTextColor="#a0abba"
                  />

                  <View style={styles.addressSectionCard}>
                    <View style={styles.addressSectionHeader}>
                      <View style={{ flex: 1, paddingRight: 8 }}>
                        <PaperText style={styles.addressSectionTitle}>Delivery address</PaperText>
                        <PaperText style={styles.addressSectionSub}>
                          Enter manually or let the browser add your location pin.
                        </PaperText>
                      </View>
                      <TouchableOpacity style={styles.locationBtn} onPress={handleUseCurrentLocation}>
                        <PaperText style={styles.locationBtnText}>Use current location</PaperText>
                      </TouchableOpacity>
                    </View>

                    <PaperText style={styles.inputLabel}>House / flat / building</PaperText>
                    <TextInput
                      style={styles.textInput}
                      value={house}
                      onChangeText={setHouse}
                      placeholder="Flat, House, Building name"
                      placeholderTextColor="#a0abba"
                    />

                    <PaperText style={styles.inputLabel}>Road / area / locality</PaperText>
                    <TextInput
                      style={styles.textInput}
                      value={road}
                      onChangeText={setRoad}
                      placeholder="Road, Area, Locality name"
                      placeholderTextColor="#a0abba"
                    />

                    <View style={styles.rowInputs}>
                      <View style={{ flex: 1, marginRight: 10 }}>
                        <PaperText style={styles.inputLabel}>Landmark</PaperText>
                        <TextInput
                          style={styles.textInput}
                          value={landmark}
                          onChangeText={setLandmark}
                          placeholder="e.g. Near park"
                          placeholderTextColor="#a0abba"
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <PaperText style={styles.inputLabel}>City</PaperText>
                        <TextInput
                          style={styles.textInput}
                          value={city}
                          onChangeText={setCity}
                          placeholder="City"
                          placeholderTextColor="#a0abba"
                        />
                      </View>
                    </View>

                    <View style={styles.rowInputs}>
                      <View style={{ flex: 1, marginRight: 10 }}>
                        <PaperText style={styles.inputLabel}>State</PaperText>
                        <TextInput
                          style={styles.textInput}
                          value={state}
                          onChangeText={setState}
                          placeholder="State"
                          placeholderTextColor="#a0abba"
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <PaperText style={styles.inputLabel}>Pincode</PaperText>
                        <TextInput
                          style={styles.textInput}
                          value={pincode}
                          onChangeText={setPincode}
                          keyboardType="number-pad"
                          placeholder="Pincode"
                          placeholderTextColor="#a0abba"
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.paymentSectionCard}>
                    <PaperText style={styles.paymentTitle}>Payment mode</PaperText>
                    <PaperText style={styles.paymentDesc}>
                      Demo checkout uses Cash on Delivery / UPI on delivery.
                    </PaperText>
                  </View>
                </View>
              </ScrollView>
            )}

            <View style={[styles.checkoutBar, { bottom: 0 }]}>
              <View>
                <PaperText style={styles.checkoutTotalLabel}>Grand Total</PaperText>
                <PaperText style={styles.checkoutTotalValue}>Rs. {grandTotal}</PaperText>
              </View>
              <Button
                mode="contained"
                onPress={checkoutStep ? handleCheckout : () => setCheckoutStep(true)}
                style={styles.checkoutBtn}
                labelStyle={styles.checkoutBtnLabel}
              >
                {checkoutStep ? "Place Order" : "Proceed to Checkout"}
              </Button>
            </View>
          </View>
        )}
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
    shadowOpacity: 0.14,
    shadowRadius: 7,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
  },
  clearBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyScrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 24,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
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
    borderColor: '#d6e8f3',
    elevation: 4,
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  emptyImage: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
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
    paddingBottom: 160,
  },
  addressBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#dcebf4',
  },
  addressIcon: {
    width: 24,
    height: 24,
    marginRight: 12,
  },
  addressTextContainer: {
    flex: 1,
  },
  addressLabel: {
    fontSize: 10,
    color: '#66748a',
    fontWeight: '700',
  },
  addressText: {
    fontSize: 13,
    color: '#173b57',
    fontWeight: 'bold',
    marginTop: 1,
  },
  itemsContainer: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#173b57',
    marginBottom: 12,
  },
  itemCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#dcebf4',
  },
  cardRow: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
  },
  imageContainer: {
    width: 60,
    height: 60,
    borderRadius: 10,
    backgroundColor: '#f4fbff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  itemImage: {
    width: 44,
    height: 44,
    resizeMode: 'contain',
  },
  detailsContainer: {
    flex: 1,
    paddingRight: 6,
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#173b57',
    lineHeight: 16,
  },
  itemDesc: {
    fontSize: 10,
    color: '#66748a',
    marginTop: 2,
  },
  itemMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 6,
  },
  itemMetaText: {
    fontSize: 9,
    color: '#66748a',
    fontWeight: '800',
  },
  itemDiscount: {
    fontSize: 9,
    color: '#008b3c',
    fontWeight: '900',
  },
  itemPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0878be',
  },
  itemMrp: {
    fontSize: 10,
    color: '#8a97aa',
    textDecorationLine: 'line-through',
  },
  actionsContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 70,
  },
  deleteBtn: {
    margin: 0,
    padding: 0,
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f4fbff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#cfe4f1',
    overflow: 'hidden',
  },
  quantityBtn: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityBtnText: {
    fontSize: 15,
    fontWeight: '900',
    color: '#0878be',
  },
  quantityValue: {
    fontSize: 12,
    fontWeight: '900',
    color: '#173b57',
    paddingHorizontal: 6,
  },
  billDetailsCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#dcebf4',
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  billLabel: {
    fontSize: 12,
    color: '#66748a',
    fontWeight: '700',
  },
  billValue: {
    fontSize: 12,
    color: '#173b57',
    fontWeight: '800',
  },
  freeText: {
    color: '#008b3c',
    fontWeight: '900',
  },
  discountText: {
    color: '#ff5722',
  },
  divider: {
    height: 1,
    backgroundColor: '#eef4f8',
    marginVertical: 10,
  },
  totalRow: {
    marginBottom: 0,
    marginTop: 4,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '900',
    color: '#173b57',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0878be',
  },
  safetyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eefcf5',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccefdc',
  },
  safetyIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  safetyText: {
    fontSize: 10,
    color: '#008b3c',
    fontWeight: '800',
    flex: 1,
    lineHeight: 14,
  },
  checkoutBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#d9e8f2',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 10,
  },
  checkoutTotalLabel: {
    fontSize: 10,
    color: '#66748a',
    fontWeight: '700',
  },
  checkoutTotalValue: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0878be',
    marginTop: 2,
    lineHeight: 22,
  },
  checkoutBtn: {
    borderRadius: 12,
    backgroundColor: '#0878be',
    elevation: 0,
    paddingHorizontal: 14,
  },
  checkoutBtnLabel: {
    fontSize: 13,
    fontWeight: '900',
    color: '#ffffff',
  },
  // Form styles
  checkoutForm: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  checkoutSubTitle: {
    fontSize: 10,
    fontWeight: '900',
    color: '#0878be',
    letterSpacing: 1,
  },
  checkoutMainTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#173b57',
    marginTop: 4,
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '900',
    color: '#173b57',
    marginBottom: 6,
    marginTop: 14,
  },
  textInput: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5eff7',
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: '#173b57',
    height: 46,
  },
  addressSectionCard: {
    backgroundColor: '#f1f7fc',
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#d9e8f3',
  },
  addressSectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#d6e6f2',
    paddingBottom: 12,
    marginBottom: 4,
  },
  addressSectionTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#173b57',
  },
  addressSectionSub: {
    fontSize: 9,
    color: '#66748a',
    marginTop: 2,
    lineHeight: 12,
  },
  locationBtn: {
    backgroundColor: '#006cb4',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationBtnText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: '900',
  },
  rowInputs: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentSectionCard: {
    backgroundColor: '#eef7fc',
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#cfe4f1',
  },
  paymentTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#173b57',
  },
  paymentDesc: {
    fontSize: 10,
    color: '#66748a',
    marginTop: 4,
    lineHeight: 14,
  },
  // Wishlist Section Styles
  wishlistSectionContainer: {
    marginTop: 32,
    width: '100%',
  },
  wishlistCartSectionContainer: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  wishlistSectionTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#173b57',
    marginBottom: 12,
    textAlign: 'center',
  },
  wishlistScroll: {
    gap: 12,
    paddingBottom: 8,
  },
  wishlistCard: {
    width: 130,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#cfe4f1',
    padding: 8,
    alignItems: 'center',
  },
  wishlistCardImageContainer: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#f4fbff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  wishlistCardImage: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
  wishlistCardTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#173b57',
    textAlign: 'center',
    width: '100%',
  },
  wishlistCardPrice: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#0878be',
    marginVertical: 4,
  },
  wishlistAddBtn: {
    backgroundColor: '#0878be',
    borderRadius: 8,
    paddingVertical: 5,
    paddingHorizontal: 10,
    width: '100%',
    alignItems: 'center',
    marginTop: 2,
  },
  wishlistAddBtnText: {
    color: '#ffffff',
    fontSize: 9.5,
    fontWeight: '900',
  },
  plusIconBtn: {
    backgroundColor: '#0878be',
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusIconText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '900',
    lineHeight: 18,
  },
});
