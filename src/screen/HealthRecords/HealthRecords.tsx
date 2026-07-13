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

const mockRecords = [
  {
    id: 'REC-2309',
    type: 'Lab Test Report',
    title: 'Complete Blood Count (CBC)',
    date: 'June 18, 2026',
    lab: 'Max Labs, Delhi',
    status: 'Ready',
    statusColor: '#16a34a',
    icon: 'microscope',
    color: '#eefcf5',
  },
  {
    id: 'REC-1102',
    type: 'Doctor Prescription',
    title: 'General Health Checkup Rx',
    date: 'May 12, 2026',
    lab: 'Dr. Shalini Singh, Clinic',
    status: 'Ready',
    statusColor: '#16a34a',
    icon: 'file-document-outline',
    color: '#eef8fc',
  },
];

export default function HealthRecordsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  return (
    <PaperProvider theme={theme}>
      <View style={[styles.container, { paddingBottom: insets.bottom }]}>
        <Appbar.Header style={styles.header}>
          <Appbar.BackAction color="#ffffff" onPress={() => navigation.navigate('Account')} />
          <Appbar.Content title="Health Records" titleStyle={styles.headerTitle} />
        </Appbar.Header>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {mockRecords.map((item) => (
            <Card key={item.id} style={styles.recordCard} mode="contained">
              <View style={styles.cardHeader}>
                <View style={styles.typeRow}>
                  <View style={[styles.iconBg, { backgroundColor: item.color }]}>
                    <IconButton icon={item.icon} iconColor="#0878be" size={20} style={styles.iconBtn} />
                  </View>
                  <View>
                    <PaperText style={styles.typeText}>{item.type}</PaperText>
                    <PaperText style={styles.dateText}>Uploaded {item.date}</PaperText>
                  </View>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: item.statusColor + '15' }]}>
                  <PaperText style={[styles.statusText, { color: item.statusColor }]}>{item.status}</PaperText>
                </View>
              </View>

              <View style={styles.divider} />

              <PaperText style={styles.titleText}>{item.title}</PaperText>
              <PaperText style={styles.labText}>Issued by: {item.lab}</PaperText>

              <View style={styles.actionsRow}>
                <Button mode="outlined" icon="eye-outline" onPress={() => {}} style={styles.actionBtn}>
                  View
                </Button>
                <Button mode="outlined" icon="download-outline" onPress={() => {}} style={styles.actionBtn}>
                  Download
                </Button>
              </View>
            </Card>
          ))}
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
  recordCard: {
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBg: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtn: {
    margin: 0,
  },
  typeText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0878be',
  },
  dateText: {
    fontSize: 11,
    color: '#94a3b8',
    marginTop: 1,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 12,
  },
  titleText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 4,
  },
  labText: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '600',
    marginBottom: 14,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    borderRadius: 10,
  },
});
