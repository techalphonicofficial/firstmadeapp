import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { IconButton } from 'react-native-paper';

const { width } = Dimensions.get('window');

const FIRST_PAGE_IMG = require('../../assest/images/firstpage.png');
const SECOND_PAGE_IMG = require('../../assest/images/second.png');
const THREE_PAGE_IMG = require('../../assest/images/three.png');

const onboardingPages = [
  {
    title: 'View & Buy Medicine online',
    subtitle: 'Find and order your required medicines instantly with direct pharmacist checking.',
    image: FIRST_PAGE_IMG,
  },
  {
    title: 'Save your time with us',
    subtitle: 'Get 15-minute express delivery to your doorstep. Save time for what matters.',
    image: SECOND_PAGE_IMG,
  },
  {
    title: 'We provide home delivery',
    subtitle: '100% genuine medicines delivered with secure, temperature-controlled packaging.',
    image: THREE_PAGE_IMG,
  },
];

export default function OnboardingScreen() {
  const navigation = useNavigation<any>();
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const handleNext = () => {
    if (activeSlide < onboardingPages.length - 1) {
      scrollRef.current?.scrollTo({
        x: (activeSlide + 1) * width,
        animated: true,
      });
      setActiveSlide(activeSlide + 1);
    } else {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    }
  };

  const handleSkip = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

      {/* Top Skip Button */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={handleSkip} activeOpacity={0.7}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={(event) => {
          const slide = Math.round(event.nativeEvent.contentOffset.x / width);
          if (slide !== activeSlide) {
            setActiveSlide(slide);
          }
        }}
        scrollEventThrottle={16}
        style={styles.scrollContainer}
      >
        {onboardingPages.map((page, index) => (
          <View key={index} style={styles.slide}>
            {/* Center Top Circle Image */}
            <View style={styles.imageCircleContainer}>
              <View style={styles.imageCircle}>
                <Image source={page.image} style={styles.slideImage} />
              </View>
            </View>

            {/* Typography */}
            <View style={styles.textContainer}>
              <Text style={styles.titleText}>{page.title}</Text>
              <Text style={styles.subtitleText}>{page.subtitle}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Footer Controls */}
      <View style={styles.footerContainer}>
        {/* Snap Indicators */}
        <View style={styles.indicatorsContainer}>
          {onboardingPages.map((_, idx) => (
            <View
              key={idx}
              style={[
                styles.dot,
                activeSlide === idx && styles.dotActive,
              ]}
            />
          ))}
        </View>

        {/* Action Button */}
        <TouchableOpacity
          onPress={handleNext}
          activeOpacity={0.9}
          style={styles.actionBtn}
        >
          <Text style={styles.actionBtnText}>
            {activeSlide === onboardingPages.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  skipText: {
    color: '#64748b',
    fontSize: 15,
    fontWeight: '700',
  },
  scrollContainer: {
    flex: 1,
  },
  slide: {
    width: width,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  imageCircleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 48,
  },
  imageCircle: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#eff6ff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#e0edf8',
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 5,
  },
  slideImage: {
    width: 220,
    height: 220,
    borderRadius: 110,
    resizeMode: 'cover',
  },
  textContainer: {
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  titleText: {
    fontSize: 24,
    fontWeight: '900',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 32,
  },
  subtitleText: {
    fontSize: 15,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '500',
  },
  footerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    paddingBottom: 40,
    paddingTop: 20,
  },
  indicatorsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#cbd5e1',
  },
  dotActive: {
    backgroundColor: '#0878be',
    width: 24,
    borderRadius: 4,
  },
  actionBtn: {
    backgroundColor: '#0878be',
    borderRadius: 14,
    paddingHorizontal: 28,
    paddingVertical: 14,
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },
  actionBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '800',
  },
});
