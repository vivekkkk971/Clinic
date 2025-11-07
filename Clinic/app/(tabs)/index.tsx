import React from 'react';
import { Image } from 'expo-image';
import { Platform, StyleSheet, View, TouchableOpacity } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import PatientCard from '@/components/patient-card';
import { initDB, getPatients } from '@/lib/db';

export default function HomeScreen() {
  const [patients, setPatients] = React.useState<any[]>([]);

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        await initDB();
        const p = await getPatients();
        if (mounted) setPatients(p);
      } catch (e) {
        console.warn('DB init error', e);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <ParallaxScrollView
        headerBackgroundColor={{ light: '#1E3A8A', dark: '#122147' }}
        headerImage={<Image source={require('@/assets/images/partial-react-logo.png')} style={styles.reactLogo} />}
        data={patients}
        keyExtractor={(item: any) => String(item.id)}
        renderItem={({ item }: { item: any }) => (
          <PatientCard
            name={item.name}
            phone={item.phone}
            total={item.total}
            paid={item.paid}
            pending={item.pending}
            onPress={() => {
              // placeholder: open appointment creation
              console.log('Make appointment for', item.name);
            }}
          />
        )}
        ListHeaderComponent={
          <ThemedView style={styles.headerContainer}>
            <ThemedText type="title">OPD</ThemedText>
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <ThemedText type="defaultSemiBold">39</ThemedText>
                <ThemedText>Total Patients</ThemedText>
              </View>
              <View style={styles.statBox}>
                <ThemedText type="defaultSemiBold">15</ThemedText>
                <ThemedText>New Patients</ThemedText>
              </View>
              <View style={styles.statBox}>
                <ThemedText type="defaultSemiBold">24</ThemedText>
                <ThemedText>Old Patients</ThemedText>
              </View>
            </View>
          </ThemedView>
        }
      />
      <TouchableOpacity style={styles.fab} activeOpacity={0.8} onPress={() => console.log('Add')}>
        <ThemedText style={{ color: '#fff', fontWeight: '700' }}>+</ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerContainer: {
    paddingBottom: 8,
    paddingTop: 12,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  fab: {
    position: 'absolute',
    right: 18,
    bottom: 18,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1E3A8A',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
});
