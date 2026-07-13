import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  TextInput,
  Alert,
  Modal as RNModal,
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
  Portal,
} from 'react-native-paper';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0878be',
    secondary: '#f3d900',
  },
};

const getBadgeColors = (type: string) => {
  const t = type.toLowerCase();
  if (t === 'home') {
    return { bg: '#e0f2fe', text: '#0369a1' };
  } else if (t === 'work') {
    return { bg: '#dcfce7', text: '#15803d' };
  }
  return { bg: '#f3e8ff', text: '#7e22ce' };
};

const getAddressIcon = (type: string) => {
  const t = type.toLowerCase();
  if (t === 'home') return 'home-outline';
  if (t === 'work') return 'briefcase-outline';
  return 'map-marker-outline';
};

export default function ManageAddressScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  const [addresses, setAddresses] = useState([
    {
      id: '1',
      type: 'Home',
      name: 'Swati Mishra',
      address: 'H-402, Green Valley Apartments, Sector 4',
      city: 'Delhi',
      pincode: '110001',
      phone: '6307234318',
    },
    {
      id: '2',
      type: 'Work',
      name: 'Swati Mishra',
      address: 'Tower B, Tech Park, Sector 62',
      city: 'Noida',
      pincode: '201301',
      phone: '6307234318',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newType, setNewType] = useState('Home');
  const [newName, setNewName] = useState('Swati Mishra');
  const [newAddress, setNewAddress] = useState('');
  const [newCity, setNewCity] = useState('Delhi');
  const [newPincode, setNewPincode] = useState('');

  const handleAddAddress = () => {
    if (!newAddress.trim() || !newPincode.trim()) {
      Alert.alert('Required Fields', 'Please enter address details and pincode.');
      return;
    }
    const newlyCreated = {
      id: String(addresses.length + 1),
      type: newType,
      name: newName,
      address: newAddress,
      city: newCity,
      pincode: newPincode,
      phone: '6307234318',
    };
    setAddresses([...addresses, newlyCreated]);
    setShowAddModal(false);
    setNewAddress('');
    setNewPincode('');
    Alert.alert('Success', 'Address added successfully.');
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Address',
      'Are you sure you want to delete this address?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => {
          setAddresses(addresses.filter((addr) => addr.id !== id));
        }},
      ]
    );
  };

  return (
    <PaperProvider theme={theme}>
      <View style={styles.container}>
        <Appbar.Header style={styles.header}>
          <Appbar.BackAction color="#ffffff" onPress={() => navigation.navigate('Account')} />
          <Appbar.Content title="Manage Addresses" titleStyle={styles.headerTitle} />
        </Appbar.Header>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {addresses.map((addr) => {
            const badge = getBadgeColors(addr.type);
            const iconName = getAddressIcon(addr.type);
            return (
              <Card key={addr.id} style={styles.addressCard} mode="contained">
                <View style={styles.cardHeader}>
                  <View style={styles.headerLeft}>
                    <IconButton
                      icon={iconName}
                      iconColor={badge.text}
                      size={20}
                      style={[styles.addressIcon, { backgroundColor: badge.bg }]}
                    />
                    <View style={[styles.typeBadge, { backgroundColor: badge.bg }]}>
                      <PaperText style={[styles.typeText, { color: badge.text }]}>{addr.type}</PaperText>
                    </View>
                  </View>
                  <IconButton
                    icon="delete-outline"
                    iconColor="#ef4444"
                    size={20}
                    style={styles.deleteIcon}
                    onPress={() => handleDelete(addr.id)}
                  />
                </View>

                <PaperText style={styles.nameText}>{addr.name}</PaperText>
                <PaperText style={styles.addressText}>{addr.address}</PaperText>
                <PaperText style={styles.cityText}>{addr.city} - {addr.pincode}</PaperText>
                
                <View style={styles.divider} />
                
                <View style={styles.contactRow}>
                  <IconButton icon="phone-outline" iconColor="#64748b" size={14} style={styles.contactIcon} />
                  <PaperText style={styles.phoneText}>+91 {addr.phone}</PaperText>
                </View>
              </Card>
            );
          })}

          <Button
            mode="contained"
            icon="plus"
            onPress={() => setShowAddModal(true)}
            style={styles.addBtn}
            labelStyle={styles.addBtnLabel}
          >
            Add New Address
          </Button>
        </ScrollView>

        <RNModal
          visible={showAddModal}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowAddModal(false)}
        >
          <View style={styles.bottomSheetOverlay}>
            <TouchableOpacity
              style={styles.bottomSheetBackdrop}
              activeOpacity={1}
              onPress={() => setShowAddModal(false)}
            />
            <View style={styles.bottomSheetContent}>
              <View style={styles.bottomSheetDragHandle} />
              <PaperText style={styles.modalTitle}>Add New Address</PaperText>

              <View style={styles.typeSelection}>
                {['Home', 'Work', 'Other'].map((t) => (
                  <TouchableOpacity
                    key={t}
                    style={[styles.typeBtn, newType === t && styles.typeBtnActive]}
                    onPress={() => setNewType(t)}
                  >
                    <PaperText style={[styles.typeBtnText, newType === t && styles.typeBtnTextActive]}>
                      {t}
                    </PaperText>
                  </TouchableOpacity>
                ))}
              </View>

              <PaperText style={styles.inputLabel}>Receiver's Name</PaperText>
              <TextInput
                style={styles.input}
                value={newName}
                onChangeText={setNewName}
                placeholder="Full Name"
                placeholderTextColor="#94a3b8"
              />

              <PaperText style={styles.inputLabel}>Flat / House No. / Area</PaperText>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={newAddress}
                onChangeText={setNewAddress}
                placeholder="Address details"
                placeholderTextColor="#94a3b8"
                multiline
              />

              <View style={styles.rowInputs}>
                <View style={{ flex: 1, marginRight: 10 }}>
                  <PaperText style={styles.inputLabel}>City</PaperText>
                  <TextInput
                    style={styles.input}
                    value={newCity}
                    onChangeText={setNewCity}
                    placeholder="City"
                    placeholderTextColor="#94a3b8"
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <PaperText style={styles.inputLabel}>Pincode</PaperText>
                  <TextInput
                    style={styles.input}
                    value={newPincode}
                    onChangeText={setNewPincode}
                    placeholder="Pincode"
                    placeholderTextColor="#94a3b8"
                    keyboardType="number-pad"
                  />
                </View>
              </View>

              <View style={styles.modalActions}>
                <Button
                  mode="outlined"
                  onPress={() => setShowAddModal(false)}
                  style={styles.modalBtn}
                >
                  Cancel
                </Button>
                <Button
                  mode="contained"
                  onPress={handleAddAddress}
                  style={styles.modalBtn}
                >
                  Save
                </Button>
              </View>
            </View>
          </View>
        </RNModal>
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
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
  },
  scrollContent: {
    padding: 16,
    gap: 16,
    paddingBottom: 90, // prevents bottom tab bar overlap
  },
  addressCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0a192f',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1.5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addressIcon: {
    margin: 0,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  deleteIcon: {
    margin: 0,
  },
  nameText: {
    fontSize: 15.5,
    fontWeight: '900',
    color: '#0f172a',
    marginBottom: 4,
  },
  addressText: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
    fontWeight: '600',
  },
  cityText: {
    fontSize: 12.5,
    color: '#64748b',
    fontWeight: '700',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 12,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactIcon: {
    margin: 0,
    marginRight: 4,
  },
  phoneText: {
    fontSize: 12.5,
    color: '#475569',
    fontWeight: '700',
  },
  addBtn: {
    marginTop: 8,
    borderRadius: 14,
    paddingVertical: 6,
    backgroundColor: '#0878be',
  },
  addBtnLabel: {
    fontSize: 14.5,
    fontWeight: '900',
  },
  modalContainer: {
    backgroundColor: '#ffffff',
    margin: 20,
    borderRadius: 22,
    padding: 20,
    gap: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0f172a',
    marginBottom: 6,
    textAlign: 'center',
  },
  typeSelection: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 4,
  },
  typeBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  typeBtnActive: {
    borderColor: '#0878be',
    backgroundColor: '#e0f2fe',
  },
  typeBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748b',
  },
  typeBtnTextActive: {
    color: '#0878be',
    fontWeight: '900',
  },
  inputLabel: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#475569',
    marginBottom: 2,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13.5,
    color: '#0f172a',
  },
  textArea: {
    height: 60,
    textAlignVertical: 'top',
  },
  rowInputs: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  modalBtn: {
    flex: 1,
    borderRadius: 10,
  },
  bottomSheetOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
  },
  bottomSheetBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  bottomSheetContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 20,
    gap: 12,
  },
  bottomSheetDragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#cbd5e1',
    alignSelf: 'center',
    marginBottom: 12,
  },
});
