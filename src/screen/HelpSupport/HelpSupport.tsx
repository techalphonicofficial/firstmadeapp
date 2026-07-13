import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  TextInput,
  Alert,
  Linking,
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

const faqs = [
  {
    id: '1',
    question: 'How do I upload a prescription?',
    answer:
      'Go to the Rx section from the bottom navigation or Home screen. Tap "Upload Rx", choose your file, and submit. Our pharmacist will verify within 2–4 hours.',
  },
  {
    id: '2',
    question: 'Can I cancel or return an order?',
    answer:
      'Yes. Go to My Orders, select the order you want to cancel or return, and tap the Cancel / Return button. Refunds are processed within 5–7 business days.',
  },
  {
    id: '3',
    question: 'How long does delivery take?',
    answer:
      'Standard delivery is 90 minutes for in-stock items. For prescription medicines, delivery starts after pharmacist verification is complete.',
  },
  {
    id: '4',
    question: 'Are my medicines 100% genuine?',
    answer:
      'Yes. FirstMED sources medicines only from authorised manufacturers and distributors. Every product has a batch verification code.',
  },
  {
    id: '5',
    question: 'How do I track my order?',
    answer:
      'Open My Orders from the Account tab. Tap "Track Order" on any active order to see the live map with real-time courier updates.',
  },
];

const contactOptions = [
  { id: 'chat', label: 'Live Chat', sub: 'Avg response: 2 min', icon: 'chat-processing-outline', color: '#eefcf5', iconColor: '#16a34a' },
  { id: 'call', label: 'Call Us', sub: '1800-XXX-XXXX (Toll Free)', icon: 'phone-outline', color: '#eef8fc', iconColor: '#0878be' },
  { id: 'email', label: 'Email Us', sub: 'support@firstmed.in', icon: 'email-outline', color: '#fff9e6', iconColor: '#d97706' },
];

export default function HelpSupportScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const handleContact = (id: string) => {
    if (id === 'call') {
      Linking.openURL('tel:1800000000');
    } else if (id === 'email') {
      Linking.openURL('mailto:support@firstmed.in');
    } else {
      Alert.alert('Live Chat', 'Connecting you to our pharmacist support agent…');
    }
  };

  const handleSubmitQuery = () => {
    if (!query.trim()) {
      Alert.alert('Empty Message', 'Please type your query before submitting.');
      return;
    }
    Alert.alert('Query Submitted', 'Our support team will respond within 24 hours. Thank you!');
    setQuery('');
  };

  return (
    <PaperProvider theme={theme}>
      <View style={[styles.container, { paddingBottom: insets.bottom }]}>
        <Appbar.Header style={styles.header}>
          <Appbar.BackAction color="#ffffff" onPress={() => navigation.navigate('Account')} />
          <Appbar.Content title="Help & Support" titleStyle={styles.headerTitle} />
        </Appbar.Header>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

          {/* Hero Banner */}
          <View style={styles.heroBanner}>
            <View style={styles.heroIconContainer}>
              <IconButton icon="headset" iconColor="#0878be" size={32} style={styles.heroIcon} />
            </View>
            <PaperText style={styles.heroTitle}>How can we help you?</PaperText>
            <PaperText style={styles.heroSub}>24/7 support from our pharmacist team</PaperText>
          </View>

          {/* Contact Options */}
          <PaperText style={styles.sectionLabel}>Get in touch</PaperText>
          <View style={styles.contactGrid}>
            {contactOptions.map((opt) => (
              <TouchableOpacity
                key={opt.id}
                style={styles.contactCard}
                activeOpacity={0.8}
                onPress={() => handleContact(opt.id)}
              >
                <View style={[styles.contactIconBg, { backgroundColor: opt.color }]}>
                  <IconButton icon={opt.icon} iconColor={opt.iconColor} size={24} style={styles.contactIconBtn} />
                </View>
                <PaperText style={styles.contactLabel}>{opt.label}</PaperText>
                <PaperText style={styles.contactSub}>{opt.sub}</PaperText>
              </TouchableOpacity>
            ))}
          </View>

          {/* FAQs */}
          <PaperText style={styles.sectionLabel}>Frequently Asked Questions</PaperText>
          <View style={styles.faqList}>
            {faqs.map((faq) => {
              const isOpen = expandedFaq === faq.id;
              return (
                <Card key={faq.id} style={styles.faqCard} mode="contained">
                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => setExpandedFaq(isOpen ? null : faq.id)}
                    style={styles.faqHeader}
                  >
                    <PaperText style={styles.faqQuestion}>{faq.question}</PaperText>
                    <IconButton
                      icon={isOpen ? 'chevron-up' : 'chevron-down'}
                      iconColor="#0878be"
                      size={20}
                      style={styles.faqChevron}
                    />
                  </TouchableOpacity>
                  {isOpen && (
                    <View style={styles.faqAnswerWrap}>
                      <View style={styles.faqDivider} />
                      <PaperText style={styles.faqAnswer}>{faq.answer}</PaperText>
                    </View>
                  )}
                </Card>
              );
            })}
          </View>

          {/* Submit a Query */}
          <PaperText style={styles.sectionLabel}>Still need help?</PaperText>
          <Card style={styles.queryCard} mode="contained">
            <PaperText style={styles.queryTitle}>Send us your query</PaperText>
            <PaperText style={styles.querySub}>We'll get back to you within 24 hours</PaperText>
            <TextInput
              style={styles.queryInput}
              placeholder="Describe your issue or question..."
              placeholderTextColor="#94a3b8"
              multiline
              numberOfLines={4}
              value={query}
              onChangeText={setQuery}
              textAlignVertical="top"
            />
            <Button
              mode="contained"
              onPress={handleSubmitQuery}
              style={styles.submitBtn}
              labelStyle={styles.submitBtnLabel}
            >
              Submit Query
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
  header: {
    backgroundColor: '#0878be',
    elevation: 3,
    shadowColor: '#073c5f',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
    gap: 16,
  },

  // Hero
  heroBanner: {
    backgroundColor: '#0878be',
    borderRadius: 24,
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 20,
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 5,
    marginBottom: 4,
  },
  heroIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  heroIcon: {
    margin: 0,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#ffffff',
    textAlign: 'center',
  },
  heroSub: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.85)',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 6,
  },

  // Section label
  sectionLabel: {
    fontSize: 15,
    fontWeight: '900',
    color: '#0f172a',
    marginTop: 8,
    marginBottom: 4,
  },

  // Contact grid
  contactGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 4,
  },
  contactCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e8f2fc',
    shadowColor: '#0a192f',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  contactIconBg: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  contactIconBtn: {
    margin: 0,
  },
  contactLabel: {
    fontSize: 13,
    fontWeight: '900',
    color: '#0f172a',
    textAlign: 'center',
  },
  contactSub: {
    fontSize: 10,
    color: '#64748b',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 4,
  },

  // FAQ
  faqList: {
    gap: 10,
    marginBottom: 4,
  },
  faqCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e8f2fc',
    overflow: 'hidden',
    shadowColor: '#0a192f',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1.5,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    justifyContent: 'space-between',
  },
  faqQuestion: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0f172a',
    paddingRight: 8,
  },
  faqChevron: {
    margin: 0,
  },
  faqAnswerWrap: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  faqDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginBottom: 12,
  },
  faqAnswer: {
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 20,
    fontWeight: '600',
  },

  // Query
  queryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e8f2fc',
    shadowColor: '#0a192f',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    gap: 12,
  },
  queryTitle: {
    fontSize: 15.5,
    fontWeight: '900',
    color: '#0f172a',
  },
  querySub: {
    fontSize: 12.5,
    color: '#64748b',
    fontWeight: '600',
    marginTop: -8,
  },
  queryInput: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 13.5,
    color: '#0f172a',
    minHeight: 110,
  },
  submitBtn: {
    borderRadius: 14,
    paddingVertical: 4,
    backgroundColor: '#0878be',
    marginTop: 4,
  },
  submitBtnLabel: {
    fontSize: 14,
    fontWeight: '900',
  },
});
