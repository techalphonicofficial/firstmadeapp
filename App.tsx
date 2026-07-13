import React from 'react';
import { Image, StatusBar, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconButton } from 'react-native-paper';

import HomeScreen from './src/screen/Home/Home';
import LoginScreen from './src/screen/Login/login';
import OnboardingScreen from './src/screen/Onboarding/Onboarding';
import OTCScreen from './src/screen/OTC/OTC';
import RegisterScreen from './src/screen/Register/Register';
import SplashScreen from './src/screen/Splash/Splash';
import CartScreen from './src/screen/Cart/Cart';
import AccountScreen from './src/screen/Account/Account';
import RxScreen from './src/screen/Rx/Rx';
import ProductDetailsScreen from './src/screen/ProductDetails/ProductDetails';
import WishlistScreen from './src/screen/Wishlist/Wishlist';
import CategoryScreen from './src/screen/Category/Category';
import MyOrdersScreen from './src/screen/MyOrders/MyOrders';
import ManageAddressScreen from './src/screen/ManageAddress/ManageAddress';
import MyPrescriptionsScreen from './src/screen/MyPrescriptions/MyPrescriptions';
import NotificationsScreen from './src/screen/Notifications/Notifications';
import HealthRecordsScreen from './src/screen/HealthRecords/HealthRecords';
import PaymentMethodsScreen from './src/screen/PaymentMethods/PaymentMethods';
import TrackOrderScreen from './src/screen/TrackOrder/TrackOrder';
import HelpSupportScreen from './src/screen/HelpSupport/HelpSupport';
import SettingsScreen from './src/screen/Settings/Settings';
import { CartProvider, useCart } from './src/context/CartContext';
import { ThemeProvider } from './src/context/ThemeContext';

type RootTabParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Signup: undefined;
  Home: undefined;
  OTC: undefined;
  Category: undefined;
  Rx: undefined;
  Cart: undefined;
  ProductDetails: { product: any } | undefined;
  Account: undefined;
  Wishlist: undefined;
  MyOrders: undefined;
  ManageAddress: undefined;
  MyPrescriptions: undefined;
  Notifications: undefined;
  HealthRecords: undefined;
  PaymentMethods: undefined;
  TrackOrder: { orderId: string } | undefined;
  HelpSupport: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

function getTabIcon(routeName: keyof RootTabParamList): string {
  switch (routeName) {
    case 'Home':     return 'home';
    case 'Category': return 'view-grid';
    case 'Wishlist': return 'heart';
    case 'Cart':     return 'cart';
    case 'Account':  return 'account-circle';
    default:         return 'circle';
  }
}

function TabBarIcon({
  focused,
  routeName,
}: {
  focused: boolean;
  routeName: keyof RootTabParamList;
}) {
  return (
    <IconButton
      icon={getTabIcon(routeName)}
      iconColor={focused ? '#0878be' : '#5a6a7a'}
      size={24}
      style={{ margin: 0, padding: 0 }}
    />
  );
}

// Removed PlaceholderScreen and SearchScreen placeholder

import { useAppTheme } from './src/context/ThemeContext';

function AppContent() {
  const { totalItems } = useCart();
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useAppTheme();

  return (
    <>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={isDark ? "#0f172a" : "#0878be"} />
      <NavigationContainer>
        <Tab.Navigator
          initialRouteName="Splash"
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: '#0878be',
            tabBarInactiveTintColor: isDark ? '#94a3b8' : '#5a6a7a',
            tabBarStyle: {
              ...styles.tabBar,
              backgroundColor: colors.surface,
              borderTopColor: colors.border,
              height: 62 + insets.bottom,
              paddingBottom: insets.bottom + 6,
            },
            tabBarLabelStyle: styles.tabLabel,
            tabBarShowLabel: true,
            tabBarIcon: ({ focused }) => (
              <TabBarIcon focused={focused} routeName={route.name} />
            ),
          })}
        >
          <Tab.Screen
            name="Splash"
            component={SplashScreen}
            options={{
              tabBarItemStyle: { display: 'none' },
              tabBarStyle: { display: 'none' },
            }}
          />
          <Tab.Screen
            name="Onboarding"
            component={OnboardingScreen}
            options={{
              tabBarItemStyle: { display: 'none' },
              tabBarStyle: { display: 'none' },
            }}
          />
          <Tab.Screen
            name="Login"
            component={LoginScreen}
            options={{
              tabBarItemStyle: { display: 'none' },
              tabBarStyle: { display: 'none' },
            }}
          />
          <Tab.Screen
            name="Signup"
            component={RegisterScreen}
            options={{
              tabBarItemStyle: { display: 'none' },
              tabBarStyle: { display: 'none' },
            }}
          />
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen
            name="OTC"
            component={OTCScreen}
            options={{ tabBarItemStyle: { display: 'none' } }}
          />
          <Tab.Screen name="Category" component={CategoryScreen} />
          <Tab.Screen name="Wishlist" component={WishlistScreen} />
          <Tab.Screen
            name="Rx"
            component={RxScreen}
            options={{
              tabBarItemStyle: { display: 'none' },
            }}
          />
          <Tab.Screen
            name="Cart"
            component={CartScreen}
            options={{
              tabBarBadge: totalItems > 0 ? totalItems : undefined,
            }}
          />
          <Tab.Screen
            name="ProductDetails"
            component={ProductDetailsScreen}
            options={{
              tabBarItemStyle: { display: 'none' },
            }}
          />
          <Tab.Screen name="Account" component={AccountScreen} />
          <Tab.Screen
            name="MyOrders"
            component={MyOrdersScreen}
            options={{ tabBarItemStyle: { display: 'none' } }}
          />
          <Tab.Screen
            name="ManageAddress"
            component={ManageAddressScreen}
            options={{ tabBarItemStyle: { display: 'none' } }}
          />
          <Tab.Screen
            name="MyPrescriptions"
            component={MyPrescriptionsScreen}
            options={{ tabBarItemStyle: { display: 'none' } }}
          />
          <Tab.Screen
            name="Notifications"
            component={NotificationsScreen}
            options={{ tabBarItemStyle: { display: 'none' } }}
          />
          <Tab.Screen
            name="HealthRecords"
            component={HealthRecordsScreen}
            options={{ tabBarItemStyle: { display: 'none' } }}
          />
          <Tab.Screen
            name="PaymentMethods"
            component={PaymentMethodsScreen}
            options={{ tabBarItemStyle: { display: 'none' } }}
          />
          <Tab.Screen
            name="TrackOrder"
            component={TrackOrderScreen}
            options={{ tabBarItemStyle: { display: 'none' } }}
          />
          <Tab.Screen
            name="HelpSupport"
            component={HelpSupportScreen}
            options={{ tabBarItemStyle: { display: 'none' } }}
          />
          <Tab.Screen
            name="Settings"
            component={SettingsScreen}
            options={{ tabBarItemStyle: { display: 'none' } }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 1,
    borderTopColor: '#d0e4f8',
    backgroundColor: '#ffffff',
    paddingTop: 6,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '700',
  },
  tabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconImage: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
});

export default App;
