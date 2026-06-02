import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { capitalize, getTypeColor } from '@/utils/pokemon';

interface Props {
  type: string;
}

function TypeBadge({ type }: Props) {
  return (
    <View style={[styles.badge, { backgroundColor: getTypeColor(type) }]}>
      <Text style={styles.label}>{capitalize(type)}</Text>
    </View>
  );
}

export default React.memo(TypeBadge);

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginRight: 8,
  },
  label: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
});
