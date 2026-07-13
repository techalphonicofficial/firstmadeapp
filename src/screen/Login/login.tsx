import React, { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../../context/CartContext';

type LoginMode = 'mobile' | 'email';

const LoginScreen = () => {
  const navigation = useNavigation<any>();
  const { setIsLoggedIn } = useCart();
  const [loginMode, setLoginMode] = useState<LoginMode>('mobile');
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [securePassword, setSecurePassword] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Focus states for input borders
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  const clearErrors = () => setErrors({});

  const handleModeChange = (mode: LoginMode) => {
    setLoginMode(mode);
    setIsOtpSent(false);
    setOtp('');
    clearErrors();
  };

  const handleSendOtp = () => {
    const cleanMobile = mobileNumber.trim();

    if (!/^[0-9]{10}$/.test(cleanMobile)) {
      setErrors({ mobile: 'Please enter a valid 10-digit mobile number' });
      return;
    }

    clearErrors();
    setIsOtpSent(true);
    Alert.alert('OTP Sent', `Verification code sent to +91 ${cleanMobile}`);
  };

  const handleVerifyOtp = () => {
    if (!/^[0-9]{4,6}$/.test(otp.trim())) {
      setErrors({ otp: 'Please enter a valid OTP' });
      return;
    }

    clearErrors();
    setIsLoggedIn(true);
    Alert.alert('Success', 'Mobile number verified successfully', [
      { text: 'Continue', onPress: () => navigation.navigate('Home') },
    ]);
  };

  const handleEmailLogin = () => {
    clearErrors();
    setIsLoggedIn(true);
    navigation.navigate('Home');
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" backgroundColor="#0878be" />
      <View style={styles.topHeaderDecorator} />
      
      {/* Decorative Circles for a premium aesthetic */}
      <View style={styles.decoratorCircle1} />
      <View style={styles.decoratorCircle2} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.skipButton}
            onPress={() => {
              setIsLoggedIn(false);
              navigation.navigate('Home');
            }}
            activeOpacity={0.8}
          >
            <Text style={styles.skipButtonText}>Skip</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.topContent}>
          <View style={styles.logoCircle}>
            <Image
              source={require('../../assest/images/firstmed-logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.title}>FirstMED</Text>
          <Text style={styles.subtitle}>Your Trusted Healthcare Partner</Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.cardTitle}>Welcome Back</Text>
          <Text style={styles.cardSubtitle}>Login to access your medicines & reports</Text>

          <View style={styles.modeTabs}>
            <TouchableOpacity
              style={[styles.modeTab, loginMode === 'mobile' && styles.modeTabActive]}
              onPress={() => handleModeChange('mobile')}
              activeOpacity={0.88}
            >
              <Text style={[styles.modeText, loginMode === 'mobile' && styles.modeTextActive]}>
                Mobile OTP
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modeTab, loginMode === 'email' && styles.modeTabActive]}
              onPress={() => handleModeChange('email')}
              activeOpacity={0.88}
            >
              <Text style={[styles.modeText, loginMode === 'email' && styles.modeTextActive]}>
                Email Login
              </Text>
            </TouchableOpacity>
          </View>

          {loginMode === 'mobile' ? (
            <View>
              <Text style={styles.label}>Mobile Number</Text>
              <View 
                style={[
                  styles.phoneInputWrap, 
                  errors.mobile && styles.inputError,
                  focusedInput === 'mobile' && styles.inputFocused
                ]}
              >
                <View style={styles.countryBox}>
                  <Text style={styles.countryCode}>+91</Text>
                </View>
                <TextInput
                  style={styles.input}
                  placeholder="Enter 10-digit mobile number"
                  placeholderTextColor="#94a3b8"
                  value={mobileNumber}
                  onChangeText={text => {
                    setMobileNumber(text.replace(/[^0-9]/g, ''));
                    clearErrors();
                  }}
                  onFocus={() => setFocusedInput('mobile')}
                  onBlur={() => setFocusedInput(null)}
                  keyboardType="phone-pad"
                  maxLength={10}
                  editable={!isOtpSent}
                />
              </View>
              {!!errors.mobile && <Text style={styles.errorText}>{errors.mobile}</Text>}

              {isOtpSent && (
                <View style={styles.otpBlock}>
                  <View style={styles.otpHeaderRow}>
                    <Text style={styles.label}>Verify OTP</Text>
                    <TouchableOpacity onPress={handleSendOtp} activeOpacity={0.8}>
                      <Text style={styles.linkText}>Resend OTP</Text>
                    </TouchableOpacity>
                  </View>
                  <TextInput
                    style={[
                      styles.fullInput, 
                      styles.otpInput, 
                      errors.otp && styles.inputError,
                      focusedInput === 'otp' && styles.inputFocused
                    ]}
                    placeholder="Enter OTP"
                    placeholderTextColor="#94a3b8"
                    value={otp}
                    onChangeText={text => {
                      setOtp(text.replace(/[^0-9]/g, ''));
                      clearErrors();
                    }}
                    onFocus={() => setFocusedInput('otp')}
                    onBlur={() => setFocusedInput(null)}
                    keyboardType="number-pad"
                    maxLength={6}
                  />
                  {!!errors.otp && <Text style={styles.errorText}>{errors.otp}</Text>}
                </View>
              )}

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={isOtpSent ? handleVerifyOtp : handleSendOtp}
                activeOpacity={0.92}
              >
                <Text style={styles.primaryButtonText}>
                  {isOtpSent ? 'Verify OTP' : 'Send OTP'}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View>
              <Text style={styles.label}>Email Address</Text>
              <View 
                style={[
                  styles.inputIconWrapper,
                  errors.email && styles.inputError,
                  focusedInput === 'email' && styles.inputFocused
                ]}
              >
                <Text style={styles.inputEmojiIcon}>✉️</Text>
                <TextInput
                  style={styles.iconInput}
                  placeholder="Enter email address"
                  placeholderTextColor="#94a3b8"
                  value={email}
                  onChangeText={text => {
                    setEmail(text);
                    clearErrors();
                  }}
                  onFocus={() => setFocusedInput('email')}
                  onBlur={() => setFocusedInput(null)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
              {!!errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

              <Text style={[styles.label, styles.passwordLabel]}>Password</Text>
              <View 
                style={[
                  styles.inputIconWrapper, 
                  errors.password && styles.inputError,
                  focusedInput === 'password' && styles.inputFocused
                ]}
              >
                <Text style={styles.inputEmojiIcon}>🔒</Text>
                <TextInput
                  style={styles.iconInput}
                  placeholder="Enter password"
                  placeholderTextColor="#94a3b8"
                  value={password}
                  onChangeText={text => {
                    setPassword(text);
                    clearErrors();
                  }}
                  onFocus={() => setFocusedInput('password')}
                  onBlur={() => setFocusedInput(null)}
                  secureTextEntry={securePassword}
                />
                <TouchableOpacity 
                  onPress={() => setSecurePassword(value => !value)}
                  style={styles.passwordShowHide}
                >
                  <Text style={styles.linkText}>{securePassword ? 'Show' : 'Hide'}</Text>
                </TouchableOpacity>
              </View>
              {!!errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

              <TouchableOpacity
                style={styles.forgotWrap}
                activeOpacity={0.8}
                onPress={() => Alert.alert('Forgot Password', 'Password reset flow will be added here.')}
              >
                <Text style={styles.linkText}>Forgot password?</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.primaryButton} onPress={handleEmailLogin} activeOpacity={0.92}>
                <Text style={styles.primaryButtonText}>Login</Text>
              </TouchableOpacity>
            </View>
          )}

          <Text style={styles.termsText}>
            By continuing, you agree to FirstMED's{'\n'}
            <Text style={styles.termsLink}>Terms of Service</Text> & <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </View>

        <View style={styles.signupRow}>
          <Text style={styles.signupText}>Don't have an account? </Text>
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.signupLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.homeIndicator} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  topHeaderDecorator: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 310,
    backgroundColor: '#0878be',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  decoratorCircle1: {
    position: 'absolute',
    top: -50,
    left: -50,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  decoratorCircle2: {
    position: 'absolute',
    top: 100,
    right: -40,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%',
    marginBottom: 10,
  },
  skipButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  skipButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  topContent: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  logo: {
    width: 64,
    height: 64,
  },
  title: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 13,
    fontWeight: '500',
    marginTop: 4,
    textAlign: 'center',
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 26,
    paddingBottom: 24,
    shadowColor: '#083e66',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 10,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 24,
  },
  modeTabs: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    borderRadius: 14,
    padding: 4,
    marginBottom: 24,
  },
  modeTab: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeTabActive: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 3,
  },
  modeText: {
    color: '#64748b',
    fontSize: 13,
    fontWeight: '600',
  },
  modeTextActive: {
    color: '#0878be',
    fontWeight: '700',
  },
  label: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  phoneInputWrap: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#e2e8f0',
    backgroundColor: '#f8fafc',
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  countryBox: {
    width: 60,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: 1.5,
    borderRightColor: '#e2e8f0',
    backgroundColor: '#f1f5f9',
  },
  countryCode: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    flex: 1,
    color: '#0f172a',
    fontSize: 14,
    fontWeight: '500',
    paddingHorizontal: 14,
    height: '100%',
  },
  inputIconWrapper: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#e2e8f0',
    backgroundColor: '#f8fafc',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
  },
  inputEmojiIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  iconInput: {
    flex: 1,
    color: '#0f172a',
    fontSize: 14,
    fontWeight: '500',
    paddingHorizontal: 8,
    height: '100%',
  },
  passwordShowHide: {
    paddingHorizontal: 14,
    justifyContent: 'center',
    height: '100%',
  },
  inputFocused: {
    borderColor: '#0878be',
    backgroundColor: '#ffffff',
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  fullInput: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#e2e8f0',
    backgroundColor: '#f8fafc',
    color: '#0f172a',
    fontSize: 14,
    fontWeight: '500',
    paddingHorizontal: 14,
  },
  inputError: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  errorText: {
    color: '#ef4444',
    fontSize: 11,
    fontWeight: '500',
    marginTop: 6,
  },
  otpBlock: {
    marginTop: 16,
  },
  otpHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  otpInput: {
    textAlign: 'center',
    letterSpacing: 6,
    fontSize: 18,
    fontWeight: '700',
  },
  passwordLabel: {
    marginTop: 16,
  },
  forgotWrap: {
    alignSelf: 'flex-end',
    paddingVertical: 10,
  },
  linkText: {
    color: '#0878be',
    fontSize: 13,
    fontWeight: '600',
  },
  primaryButton: {
    height: 50,
    borderRadius: 12,
    backgroundColor: '#0878be',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  termsText: {
    color: '#64748b',
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
    marginTop: 20,
  },
  termsLink: {
    color: '#0878be',
    fontWeight: '600',
  },
  signupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  signupText: {
    color: '#64748b',
    fontSize: 14,
    fontWeight: '500',
  },
  signupLink: {
    color: '#0878be',
    fontSize: 14,
    fontWeight: '700',
  },
  homeIndicator: {
    width: 120,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#cbd5e1',
    alignSelf: 'center',
    marginTop: 32,
  },
});

export default LoginScreen;
