import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';

export function AppointmentCard({
  title,
  time,
  status,
  onPress,
}: {
  title: string;
  time?: string;
  status?: string;
  onPress?: () => void;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.iconPlaceholder} />
        <View style={styles.info}>
          <ThemedText type="defaultSemiBold">{title}</ThemedText>
          <ThemedText>{time}</ThemedText>
        </View>
        <TouchableOpacity onPress={onPress} style={styles.actionIcon} activeOpacity={0.7}>
          <Text style={{ color: Colors.light.tint }}>⋯</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconPlaceholder: {
    width: 46,
    height: 46,
    borderRadius: 10,
    backgroundColor: '#eef2ff',
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  actionIcon: {
    padding: 8,
  },
});

export default AppointmentCard;
