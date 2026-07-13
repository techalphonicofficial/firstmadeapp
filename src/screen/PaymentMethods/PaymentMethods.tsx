import React from 'react';
import {
  ScrollView,
  StyleSheet,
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
  Button,
} from 'react-native-paper';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0878be',
    secondary: '#f3d900',
  },
};

const mockPayments = [
  {
    id: '1',
    type: 'UPI',
    title: 'swatimishra@okaxis',
    desc: 'Google Pay / Axis Bank',
    icon: 'bank',
    color: '#eefcf5',
  },
  {
    id: '2',
    type: 'Card',
    title: 'HDFC Credit Card (•••• 4310)',
    desc: 'Expires 11/29',
    icon: 'credit-card-outline',
    color: '#eef8fc',
  },
];

export default function PaymentMethodsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  return (
    <PaperProvider theme={theme}>
      <View style={[styles.container, { paddingBottom: insets.bottom }]}>
        <Appbar.Header style={styles.header}>
          <Appbar.BackAction color="#ffffff" onPress={() => navigation.navigate('Account')} />
          <Appbar.Content title="Payment Methods" titleStyle={styles.headerTitle} />
        </Appbar.Header>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {mockPayments.map((item) => (
            <Card key={item.id} style={styles.paymentCard} mode="contained">
              <View style={styles.cardRow}>
                <View style={[styles.iconBg, { backgroundColor: item.color }]}>
                  <IconButton icon={item.icon} iconColor="#0878be" size={24} style={styles.iconBtn} />
                </View>
                <View style={styles.textContainer}>
                  <PaperText style={styles.typeText}>{item.type}</PaperText>
                  <PaperText style={styles.titleText}>{item.title}</PaperText>
                  <PaperText style={styles.descText}>{item.desc}</PaperText>
                </View>
                <IconButton icon="dots-vertical" iconColor="#64748b" size={20} />
              </View>
            </Card>
          ))}

          <Button
            mode="contained"
            icon="plus"
            onPress={() => {}}
            style={styles.addBtn}
            labelStyle={styles.addBtnLabel}
          >
            Add New Payment Method
          </Button>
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
  scrollContent: {
    padding: 16,
    gap: 16,
  },
  paymentCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#eef2f6',
    shadowColor: '#0a192f',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtn: {
    margin: 0,
  },
  textContainer: {
    flex: 1,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#0878be',
    marginBottom: 2,
  },
  titleText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0f172a',
  },
  descText: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '600',
    marginTop: 2,
  },
  addBtn: {
    marginTop: 8,
    borderRadius: 14,
    paddingVertical: 6,
    backgroundColor: '#0878be',
  },
  addBtnLabel: {
    fontSize: 15,
    fontWeight: '900',
  },
});
