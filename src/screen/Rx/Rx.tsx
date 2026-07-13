import React, { useCallback, useRef, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  ActivityIndicator,
  ScrollView as ScrollViewType,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCart } from '../../context/CartContext';
import {
  Button,
  Card,
  IconButton,
  MD3LightTheme as DefaultTheme,
  PaperProvider,
  Text as PaperText,
} from 'react-native-paper';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0878be',
    secondary: '#f3d900',
  },
};

export default function RxScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const scrollRef = useRef<ScrollViewType>(null);

  // Context states
  const { isLoggedIn, setIsLoggedIn } = useCart();

  // Rx Login states
  const [rxMobileNumber, setRxMobileNumber] = useState('');
  const [rxOtp, setRxOtp] = useState('');
  const [rxIsOtpSent, setRxIsOtpSent] = useState(false);
  const [rxLoginError, setRxLoginError] = useState('');

  // Form states
  const [fileName, setFileName] = useState('No file chosen');

  // Verification states: 'pending' | 'verifying' | 'verified'
  const [verifStatus, setVerifStatus] = useState<'pending' | 'verifying' | 'verified'>('pending');

  const handleChooseFile = () => {
    setFileName('prescription_doctor_signed.pdf');
  };

  const handleRxSendOtp = () => {
    const cleanMobile = rxMobileNumber.trim();
    if (!/^[0-9]{10}$/.test(cleanMobile)) {
      setRxLoginError('Please enter a valid 10-digit mobile number');
      return;
    }
    setRxLoginError('');
    setRxIsOtpSent(true);
    Alert.alert('OTP Sent', `Verification code sent to +91 ${cleanMobile}`);
  };

  const handleRxVerifyOtp = () => {
    if (!/^[0-9]{4,6}$/.test(rxOtp.trim())) {
      setRxLoginError('Please enter a valid OTP');
      return;
    }
    setRxLoginError('');
    setIsLoggedIn(true);
    Alert.alert('Success', 'Mobile number verified successfully');
  };

  useFocusEffect(
    useCallback(() => {
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    }, [])
  );

  const handleVerify = () => {
    if (fileName === 'No file chosen') {
      Alert.alert('Required File', 'Please upload a Prescription File.');
      return;
    }

    setVerifStatus('verifying');

    // Simulate verification delay
    setTimeout(() => {
      setVerifStatus('verified');
      Alert.alert('Verification Success', 'Your prescription has been successfully submitted and verified!');
    }, 2000);
  };

  return (
    <PaperProvider theme={theme}>
      <View style={[styles.container, { paddingBottom: insets.bottom }]}>
        <View style={[styles.customHeader, { paddingTop: insets.top, height: 56 + insets.top }]}>
          <View style={styles.headerContent}>
            <IconButton
              icon="arrow-left"
              iconColor="#ffffff"
              size={24}
              onPress={() => navigation.navigate('Home')}
              style={styles.backBtn}
            />
            <PaperText style={styles.headerTitle}>Rx Verification</PaperText>
          </View>
        </View>

        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header Banner Card */}
          <View style={styles.rxHeaderCard}>
            <View style={styles.blueBlob} />
            <View style={styles.yellowBlob} />
            <View style={styles.mixBlob} />
            <View style={styles.glassLayer} />

            <View style={styles.rxHeaderContent}>
              <PaperText style={styles.rxTagText}>PRESCRIPTION VERIFICATION</PaperText>
              <PaperText style={styles.mainTitle}>Upload and verify doctor letterhead</PaperText>
              <PaperText style={styles.subTitle}>
                For restricted medicines, FirstMED checks that the prescription has patient details, doctor name, clinic letterhead, registration number and issue date.
              </PaperText>
            </View>
          </View>

          {!isLoggedIn ? (
            <Card style={styles.formCard} mode="contained">
              <PaperText style={styles.loginCardTitle}>Login to Upload Prescription</PaperText>
              <PaperText style={styles.loginCardSubtitle}>
                Please enter your 10-digit mobile number to verify your account and upload prescription.
              </PaperText>

              <View style={styles.inputGroup}>
                <PaperText style={styles.inputLabel}>Mobile Number</PaperText>
                <View style={styles.phoneInputWrap}>
                  <View style={styles.countryBox}>
                    <PaperText style={styles.countryCode}>+91</PaperText>
                  </View>
                  <TextInput
                    style={styles.phoneTextInput}
                    placeholder="Enter mobile number"
                    placeholderTextColor="#a0abba"
                    value={rxMobileNumber}
                    onChangeText={(text) => {
                      setRxMobileNumber(text.replace(/[^0-9]/g, ''));
                      setRxLoginError('');
                    }}
                    keyboardType="phone-pad"
                    maxLength={10}
                    editable={!rxIsOtpSent}
                  />
                </View>
                {!!rxLoginError && !rxIsOtpSent && (
                  <PaperText style={styles.errorText}>{rxLoginError}</PaperText>
                )}
              </View>

              {rxIsOtpSent && (
                <View style={styles.inputGroup}>
                  <PaperText style={styles.inputLabel}>Verify OTP</PaperText>
                  <TextInput
                    style={[styles.textInput, styles.otpInput]}
                    placeholder="Enter OTP"
                    placeholderTextColor="#a0abba"
                    value={rxOtp}
                    onChangeText={(text) => {
                      setRxOtp(text.replace(/[^0-9]/g, ''));
                      setRxLoginError('');
                    }}
                    keyboardType="number-pad"
                    maxLength={6}
                  />
                  {!!rxLoginError && (
                    <PaperText style={styles.errorText}>{rxLoginError}</PaperText>
                  )}
                </View>
              )}

              <Button
                mode="contained"
                onPress={rxIsOtpSent ? handleRxVerifyOtp : handleRxSendOtp}
                style={styles.verifyBtn}
                labelStyle={styles.verifyBtnLabel}
              >
                {rxIsOtpSent ? 'Verify OTP' : 'Send OTP'}
              </Button>

              {rxIsOtpSent && (
                <TouchableOpacity
                  onPress={() => {
                    setRxIsOtpSent(false);
                    setRxOtp('');
                    setRxLoginError('');
                  }}
                  style={styles.changeMobileBtn}
                  activeOpacity={0.8}
                >
                  <PaperText style={styles.changeMobileText}>Change Mobile Number</PaperText>
                </TouchableOpacity>
              )}
            </Card>
          ) : (
            <Card style={styles.formCard} mode="contained">
              <View style={styles.inputGroup}>
                <PaperText style={styles.inputLabel}>Prescription file</PaperText>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={handleChooseFile}
                  style={styles.filePickerContainer}
                >
                  <View style={styles.chooseFileBtn}>
                    <PaperText style={styles.chooseFileBtnText}>Choose File</PaperText>
                  </View>
                  <PaperText style={styles.fileNameText} numberOfLines={1}>
                    {fileName}
                  </PaperText>
                </TouchableOpacity>
              </View>

              <Button
                mode="contained"
                onPress={handleVerify}
                style={styles.verifyBtn}
                labelStyle={styles.verifyBtnLabel}
                disabled={verifStatus === 'verifying'}
              >
                {verifStatus === 'verifying' ? 'Verifying...' : 'Verify prescription'}
              </Button>
            </Card>
          )}

          {/* Verification Status Card */}
          <Card style={styles.statusCard} mode="contained">
            <PaperText style={styles.statusCardTitle}>Verification status</PaperText>

            {verifStatus === 'pending' && (
              <View style={styles.statusAlertPending}>
                <PaperText style={styles.statusAlertTitlePending}>No approved prescription yet</PaperText>
                <PaperText style={styles.statusAlertDescPending}>
                  Complete the form to unlock restricted medicine purchase buttons.
                </PaperText>
              </View>
            )}

            {verifStatus === 'verifying' && (
              <View style={styles.statusAlertVerifying}>
                <ActivityIndicator size="small" color="#0878be" style={{ marginRight: 10 }} />
                <PaperText style={styles.statusAlertTitleVerifying}>Verifying prescription...</PaperText>
              </View>
            )}

            {verifStatus === 'verified' && (
              <View style={styles.statusAlertSuccess}>
                <IconButton icon="check-circle" iconColor="#008b3c" size={24} style={{ margin: 0, marginRight: 6 }} />
                <View style={{ flex: 1 }}>
                  <PaperText style={styles.statusAlertTitleSuccess}>Prescription Approved</PaperText>
                  <PaperText style={styles.statusAlertDescSuccess}>
                    Your prescription was verified! Restricted medicine purchases are now unlocked.
                  </PaperText>
                </View>
              </View>
            )}

            <Button
              mode="outlined"
              onPress={() => navigation.navigate('OTC')}
              style={styles.shopRxBtn}
              labelStyle={styles.shopRxBtnLabel}
            >
              Shop Rx medicines
            </Button>
          </Card>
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  rxHeaderCard: {
    marginBottom: 20,
    borderRadius: 20,
    backgroundColor: '#0878be',
    overflow: 'hidden',
    shadowColor: '#073c5f',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  blueBlob: {
    position: 'absolute',
    top: -50,
    left: -40,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#ffffff',
    opacity: 0.08,
  },
  yellowBlob: {
    position: 'absolute',
    bottom: -60,
    right: -55,
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: '#f3d900',
    opacity: 0.28,
  },
  mixBlob: {
    position: 'absolute',
    bottom: 30,
    left: 80,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#f3d900',
    opacity: 0.1,
  },
  glassLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(8, 120, 190, 0.15)',
  },
  rxHeaderContent: {
    position: 'relative',
    zIndex: 10,
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 18,
  },
  rxTagText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#f3d900',
    letterSpacing: 2.5,
    marginBottom: 6,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#ffffff',
    lineHeight: 28,
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.85)',
    lineHeight: 18,
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#eef4f9',
    marginBottom: 20,
    shadowColor: '#0a426e',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  inputGroup: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '900',
    color: '#173b57',
    marginBottom: 6,
  },
  textInput: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2edf5',
    paddingHorizontal: 16,
    fontSize: 13,
    color: '#173b57',
    height: 44,
  },
  dateInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2edf5',
    overflow: 'hidden',
    height: 44,
  },
  dateInput: {
    flex: 1,
    paddingHorizontal: 16,
    fontSize: 13,
    color: '#173b57',
    height: '100%',
  },
  calendarIcon: {
    margin: 0,
    marginRight: 6,
  },
  filePickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f6faff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#98c6df',
    borderStyle: 'dashed',
    padding: 8,
    height: 44,
  },
  chooseFileBtn: {
    backgroundColor: '#0878be',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 10,
  },
  chooseFileBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  fileNameText: {
    fontSize: 11,
    color: '#66748a',
    flex: 1,
  },
  verifyBtn: {
    backgroundColor: '#0878be',
    borderRadius: 10,
    marginTop: 10,
    height: 44,
    justifyContent: 'center',
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  verifyBtnLabel: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '900',
  },
  statusCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#eef4f9',
    shadowColor: '#0a426e',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  statusCardTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#173b57',
    marginBottom: 12,
  },
  statusAlertPending: {
    backgroundColor: '#eef8ff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#cde4f2',
    marginBottom: 16,
  },
  statusAlertTitlePending: {
    fontSize: 13,
    fontWeight: '900',
    color: '#0878be',
    marginBottom: 4,
  },
  statusAlertDescPending: {
    fontSize: 11,
    color: '#66748a',
    lineHeight: 16,
  },
  statusAlertVerifying: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fffcf0',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#fbebbf',
    marginBottom: 16,
  },
  statusAlertTitleVerifying: {
    fontSize: 13,
    fontWeight: '900',
    color: '#c29d0b',
  },
  statusAlertSuccess: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#f0fdf4',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#bbf7d0',
    marginBottom: 16,
  },
  statusAlertTitleSuccess: {
    fontSize: 13,
    fontWeight: '900',
    color: '#008b3c',
    marginBottom: 4,
  },
  statusAlertDescSuccess: {
    fontSize: 11,
    color: '#66748a',
    lineHeight: 16,
  },
  shopRxBtn: {
    borderColor: '#0878be',
    borderRadius: 10,
    borderWidth: 1.5,
    height: 44,
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  shopRxBtnLabel: {
    color: '#0878be',
    fontSize: 13,
    fontWeight: '900',
  },
  loginCardTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#173b57',
    marginBottom: 8,
    textAlign: 'center',
  },
  loginCardSubtitle: {
    fontSize: 12,
    color: '#66748a',
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 18,
  },
  phoneInputWrap: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2edf5',
    backgroundColor: '#f8fafc',
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  countryBox: {
    width: 50,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: 1,
    borderRightColor: '#e2edf5',
    backgroundColor: '#f0f7ff',
  },
  countryCode: {
    color: '#0878be',
    fontSize: 13,
    fontWeight: '900',
  },
  phoneTextInput: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingHorizontal: 12,
    fontSize: 13,
    color: '#173b57',
    height: '100%',
  },
  errorText: {
    color: '#e53935',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 6,
  },
  otpInput: {
    textAlign: 'center',
    letterSpacing: 4,
    fontSize: 16,
    fontWeight: '900',
  },
  changeMobileBtn: {
    marginTop: 14,
    alignSelf: 'center',
  },
  changeMobileText: {
    color: '#0878be',
    fontSize: 12,
    fontWeight: '900',
  },
});
