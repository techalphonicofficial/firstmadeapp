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

const RegisterScreen = () => {
  const navigation = useNavigation<any>();
  const [fullName, setFullName] = useState<any>('');
  const [mobileNumber, setMobileNumber] = useState<any>('');
  const [email, setEmail] = useState<any>('');
  const [password, setPassword] = useState<any>('');
  const [confirmPassword, setConfirmPassword] = useState<any>('');
  const [securePassword, setSecurePassword] = useState<any>(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Focus states for input borders
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  const clearErrors = () => setErrors({});

  const handleSignup = () => {
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name';
    }

    if (!/^[0-9]{10}$/.test(mobileNumber.trim())) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address';
    }

    if (password.trim().length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    clearErrors();
    Alert.alert('Account Created', 'Your FirstMED account is ready', [
      { text: 'Login', onPress: () => navigation.navigate('Login') },
    ]);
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
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.backText}>{'<'}</Text>
          </TouchableOpacity>

          <View style={styles.logoCircle}>
            <Image
              source={require('../../assest/images/firstmed-logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Sign up for medicines, wellness and quick delivery</Text>
        </View>

        <View style={styles.formCard}>
          <View style={styles.inputBlock}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={[
                styles.fullInput,
                errors.fullName && styles.inputError,
                focusedInput === 'fullName' && styles.inputFocused
              ]}
              placeholder="Enter your full name"
              placeholderTextColor="#94a3b8"
              value={fullName}
              onChangeText={text => {
                setFullName(text);
                clearErrors();
              }}
              onFocus={() => setFocusedInput('fullName')}
              onBlur={() => setFocusedInput(null)}
              autoCapitalize="words"
              autoCorrect={false}
            />
            {!!errors.fullName && <Text style={styles.errorText}>{errors.fullName}</Text>}
          </View>

          <View style={styles.inputBlock}>
            <Text style={styles.label}>Mobile Number</Text>
            <View
              style={[
                styles.phoneInputWrap,
                errors.mobileNumber && styles.inputError,
                focusedInput === 'mobileNumber' && styles.inputFocused
              ]}
            >
              <View style={styles.countryBox}>
                <Text style={styles.countryCode}>+91</Text>
              </View>
              <TextInput
                style={styles.phoneInput}
                placeholder="Enter 10-digit mobile number"
                placeholderTextColor="#94a3b8"
                value={mobileNumber}
                onChangeText={text => {
                  setMobileNumber(text.replace(/[^0-9]/g, ''));
                  clearErrors();
                }}
                onFocus={() => setFocusedInput('mobileNumber')}
                onBlur={() => setFocusedInput(null)}
                keyboardType="phone-pad"
                maxLength={10}
              />
            </View>
            {!!errors.mobileNumber && <Text style={styles.errorText}>{errors.mobileNumber}</Text>}
          </View>

          <View style={styles.inputBlock}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={[
                styles.fullInput,
                errors.email && styles.inputError,
                focusedInput === 'email' && styles.inputFocused
              ]}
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
            {!!errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
          </View>

          <View style={styles.inputBlock}>
            <Text style={styles.label}>Password</Text>
            <View
              style={[
                styles.passwordWrap,
                errors.password && styles.inputError,
                focusedInput === 'password' && styles.inputFocused
              ]}
            >
              <TextInput
                style={styles.passwordInput}
                placeholder="Create password"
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
              <TouchableOpacity onPress={() => setSecurePassword((value: any) => !value)}>
                <Text style={styles.linkText}>{securePassword ? 'Show' : 'Hide'}</Text>
              </TouchableOpacity>
            </View>
            {!!errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
          </View>

          <View style={styles.inputBlock}>
            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              style={[
                styles.fullInput,
                errors.confirmPassword && styles.inputError,
                focusedInput === 'confirmPassword' && styles.inputFocused
              ]}
              placeholder="Confirm password"
              placeholderTextColor="#94a3b8"
              value={confirmPassword}
              onChangeText={text => {
                setConfirmPassword(text);
                clearErrors();
              }}
              onFocus={() => setFocusedInput('confirmPassword')}
              onBlur={() => setFocusedInput(null)}
              secureTextEntry={securePassword}
            />
            {!!errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}
          </View>

          <TouchableOpacity style={styles.primaryButton} onPress={handleSignup} activeOpacity={0.92}>
            <Text style={styles.primaryButtonText}>Create Account</Text>
          </TouchableOpacity>

          <Text style={styles.termsText}>
            By signing up, you agree to FirstMED <Text style={styles.termsLink}>Terms & Privacy Policy</Text>
          </Text>
        </View>

        <View style={styles.loginRow}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginLink}>Login</Text>
          </TouchableOpacity>
        </View>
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
    height: 390,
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
    paddingTop: Platform.OS === 'ios' ? 85 : 65,
    paddingBottom: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    position: 'absolute',
    left: 0,
    top: 2,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '900',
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
    lineHeight: 18,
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
  inputBlock: {
    marginBottom: 16,
  },
  label: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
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
  phoneInput: {
    flex: 1,
    color: '#0f172a',
    fontSize: 14,
    fontWeight: '500',
    paddingHorizontal: 14,
    paddingVertical: 0,
    height: '100%',
  },
  passwordWrap: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#e2e8f0',
    backgroundColor: '#f8fafc',
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 14,
  },
  passwordInput: {
    flex: 1,
    color: '#0f172a',
    fontSize: 14,
    fontWeight: '500',
    paddingHorizontal: 14,
    paddingVertical: 0,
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
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  loginText: {
    color: '#64748b',
    fontSize: 14,
    fontWeight: '500',
  },
  loginLink: {
    color: '#0878be',
    fontSize: 14,
    fontWeight: '700',
  },
});

export default RegisterScreen;
