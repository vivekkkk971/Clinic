import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';

export function PatientCard({
  name,
  phone,
  total,
  paid,
  pending,
  onPress,
}: {
  name: string;
  phone?: string;
  total?: number;
  paid?: number;
  pending?: number;
  onPress?: () => void;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{name?.[0] ?? 'U'}</Text>
        </View>
        <View style={styles.info}>
          <ThemedText type="defaultSemiBold">{name}</ThemedText>
          <ThemedText>{phone}</ThemedText>
        </View>
        <View style={styles.amounts}>
          <ThemedText type="defaultSemiBold">Amount</ThemedText>
          <ThemedText>{`$${total ?? 0}`}</ThemedText>
        </View>
      </View>

      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.primaryButton} onPress={onPress} activeOpacity={0.8}>
          <Text style={styles.primaryButtonText}>Make Appointment</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.ghostButton} activeOpacity={0.8}>
          <Text style={styles.ghostButtonText}>Add payment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.light.tint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: '700',
  },
  info: {
    flex: 1,
  },
  amounts: {
    alignItems: 'flex-end',
  },
  actionsRow: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 10,
  },
  primaryButton: {
    backgroundColor: Colors.light.tint,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  ghostButton: {
    borderColor: '#cbd5e1',
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginLeft: 'auto',
  },
  ghostButtonText: {
    color: Colors.light.tint,
    fontWeight: '600',
  },
});

export default PatientCard;
