import React from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Appbar,
  IconButton,
  MD3LightTheme as DefaultTheme,
  PaperProvider,
  Text as PaperText,
} from 'react-native-paper';

const { width } = Dimensions.get('window');

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0878be',
    secondary: '#f3d900',
  },
};

const mockPrescriptions = [
  {
    id: 'RX-7721',
    doctor: 'Dr. Ramesh Kumar',
    specialty: 'MD, Cardiologist',
    date: 'June 28, 2026',
    status: 'Verified',
    statusColor: '#16a34a',
    statusBg: '#f0fdf4',
    fileName: 'prescription_june_cardiologist.pdf',
    fileType: 'pdf',
    items: ['Metoprolol 50mg', 'Atorvastatin 10mg'],
  },
  {
    id: 'RX-6590',
    doctor: 'Dr. Shalini Singh',
    specialty: 'MBBS, General',
    date: 'May 12, 2026',
    status: 'Verified',
    statusColor: '#16a34a',
    statusBg: '#f0fdf4',
    fileName: 'himalaya_skincare_rx.jpg',
    fileType: 'image',
    items: ['Himalaya Face Wash', 'Amoxicillin 500mg'],
  },
];

export default function MyPrescriptionsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  return (
    <PaperProvider theme={theme}>
      <View style={[styles.container, { paddingBottom: insets.bottom }]}>

        {/* Header */}
        <Appbar.Header style={styles.header}>
          <Appbar.BackAction color="#ffffff" onPress={() => navigation.navigate('Account')} />
          <Appbar.Content title="My Prescriptions" titleStyle={styles.headerTitle} />
          <IconButton icon="plus-circle-outline" iconColor="#ffffff" size={22} onPress={() => navigation.navigate('Rx')} />
        </Appbar.Header>

        {/* Summary strip */}
        <View style={styles.summaryStrip}>
          <View style={styles.summaryItem}>
            <PaperText style={styles.summaryVal}>{mockPrescriptions.length}</PaperText>
            <PaperText style={styles.summaryLbl}>Total Rx</PaperText>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <PaperText style={[styles.summaryVal, { color: '#16a34a' }]}>
              {mockPrescriptions.filter(r => r.status === 'Verified').length}
            </PaperText>
            <PaperText style={styles.summaryLbl}>Verified</PaperText>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <PaperText style={[styles.summaryVal, { color: '#d97706' }]}>
              {mockPrescriptions.filter(r => r.status !== 'Verified').length}
            </PaperText>
            <PaperText style={styles.summaryLbl}>Pending</PaperText>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

          {mockPrescriptions.map((rx, index) => (
            <TouchableOpacity key={rx.id} style={styles.rxCard} activeOpacity={0.88}>
              {/* Colored left accent bar */}
              <View style={[styles.accentBar, { backgroundColor: rx.statusColor }]} />

              <View style={styles.cardInner}>
                {/* Card Header */}
                <View style={styles.cardHeader}>
                  <View style={styles.rxIdRow}>
                    <View style={styles.rxIdBadge}>
                      <PaperText style={styles.rxIdText}>{rx.id}</PaperText>
                    </View>
                    <PaperText style={styles.rxDateText}>{rx.date}</PaperText>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: rx.statusBg, borderColor: rx.statusColor + '40' }]}>
                    <View style={[styles.statusDot, { backgroundColor: rx.statusColor }]} />
                    <PaperText style={[styles.statusText, { color: rx.statusColor }]}>{rx.status}</PaperText>
                  </View>
                </View>

                {/* Doctor Info */}
                <View style={styles.doctorCard}>
                  <View style={styles.doctorAvatarBg}>
                    <IconButton icon="doctor" iconColor="#0878be" size={22} style={{ margin: 0 }} />
                  </View>
                  <View style={styles.doctorTextWrap}>
                    <PaperText style={styles.doctorName}>{rx.doctor}</PaperText>
                    <PaperText style={styles.doctorSpecialty}>{rx.specialty}</PaperText>
                  </View>
                </View>

                {/* File Info */}
                <View style={styles.fileRow}>
                  <IconButton
                    icon={rx.fileType === 'pdf' ? 'file-pdf-box' : 'file-image-outline'}
                    iconColor={rx.fileType === 'pdf' ? '#ef4444' : '#7c3aed'}
                    size={18}
                    style={{ margin: 0, marginRight: 6 }}
                  />
                  <PaperText style={styles.fileName} numberOfLines={1}>{rx.fileName}</PaperText>
                  <IconButton icon="download-outline" iconColor="#0878be" size={16} style={{ margin: 0 }} />
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Medicines */}
                <View>
                  <PaperText style={styles.medLabel}>Prescribed Medicines</PaperText>
                  <View style={styles.tagRow}>
                    {rx.items.map((item, idx) => (
                      <View key={idx} style={styles.tagBadge}>
                        <IconButton icon="pill" iconColor="#0878be" size={11} style={{ margin: 0, marginRight: -2 }} />
                        <PaperText style={styles.tagText}>{item}</PaperText>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}

          {/* Upload CTA */}
          <TouchableOpacity style={styles.uploadBtn} activeOpacity={0.85} onPress={() => navigation.navigate('Rx')}>
            <IconButton icon="upload" iconColor="#ffffff" size={20} style={{ margin: 0, marginRight: 4 }} />
            <PaperText style={styles.uploadBtnText}>Upload New Prescription</PaperText>
          </TouchableOpacity>

          <PaperText style={styles.footerNote}>
            🔒 Your prescriptions are encrypted and securely stored
          </PaperText>
        </ScrollView>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f6ff',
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

  /* Summary Strip */
  summaryStrip: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: '#dde9f5',
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryItem: {
    alignItems: 'center',
    flex: 1,
  },
  summaryVal: {
    fontSize: 20,
    fontWeight: '900',
    color: '#0878be',
  },
  summaryLbl: {
    fontSize: 10,
    color: '#7a8fa3',
    fontWeight: '700',
    marginTop: 2,
  },
  summaryDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#e2eaf3',
  },

  scrollContent: {
    padding: 16,
    gap: 14,
    paddingBottom: 32,
  },

  /* Rx Card */
  rxCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e2eaf3',
    flexDirection: 'row',
    overflow: 'hidden',
    shadowColor: '#0a192f',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  accentBar: {
    width: 4,
    borderTopLeftRadius: 18,
    borderBottomLeftRadius: 18,
  },
  cardInner: {
    flex: 1,
    padding: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  rxIdRow: {
    gap: 4,
  },
  rxIdBadge: {
    backgroundColor: '#e8f4fd',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  rxIdText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#0878be',
  },
  rxDateText: {
    fontSize: 10,
    color: '#94a3b8',
    marginTop: 2,
    fontWeight: '600',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    gap: 5,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
  },

  /* Doctor */
  doctorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8faff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e8f0fb',
  },
  doctorAvatarBg: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#e8f4fd',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  doctorTextWrap: {
    flex: 1,
  },
  doctorName: {
    fontSize: 13,
    fontWeight: '900',
    color: '#1a2e40',
  },
  doctorSpecialty: {
    fontSize: 10,
    color: '#64748b',
    marginTop: 2,
    fontWeight: '600',
  },

  /* File */
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fafafa',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    marginBottom: 12,
  },
  fileName: {
    flex: 1,
    fontSize: 11,
    color: '#475569',
    fontWeight: '700',
  },

  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginBottom: 10,
  },

  /* Medicines */
  medLabel: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '800',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tagBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eef6ff',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#c7e0f5',
  },
  tagText: {
    fontSize: 11,
    color: '#0878be',
    fontWeight: '800',
  },

  /* Upload CTA */
  uploadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0878be',
    borderRadius: 16,
    paddingVertical: 14,
    marginTop: 6,
    shadowColor: '#0878be',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  uploadBtnText: {
    fontSize: 15,
    fontWeight: '900',
    color: '#ffffff',
  },
  footerNote: {
    textAlign: 'center',
    fontSize: 10,
    color: '#94a3b8',
    marginTop: 8,
  },
});
