import React from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import TypeBadge from '@/components/TypeBadge';
import { usePokemon } from '@/hooks/usePokemon';
import { capitalize } from '@/utils/pokemon';
import type { RootStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route }: Props) {
  const { name } = route.params;
  const { data: pokemon, isLoading, isError } = usePokemon(name);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (isError || !pokemon) {
    return (
      <View style={styles.centered}>
        <Text>Failed to load {capitalize(name)}.</Text>
      </View>
    );
  }

  const artwork = pokemon.sprites.other['official-artwork'].front_default;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {artwork && <Image source={{ uri: artwork }} style={styles.image} />}
      <Text style={styles.number}>#{String(pokemon.id).padStart(3, '0')}</Text>
      <Text style={styles.name}>{capitalize(pokemon.name)}</Text>

      <View style={styles.types}>
        {pokemon.types.map((t) => (
          <TypeBadge key={t.type.name} type={t.type.name} />
        ))}
      </View>

      <View style={styles.info}>
        <Text style={styles.infoLabel}>Height</Text>
        <Text style={styles.infoValue}>{pokemon.height / 10} m</Text>
        <Text style={styles.infoLabel}>Weight</Text>
        <Text style={styles.infoValue}>{pokemon.weight / 10} kg</Text>
      </View>

      <Text style={styles.sectionTitle}>Base Stats</Text>
      {pokemon.stats.map((s) => (
        <View key={s.stat.name} style={styles.statRow}>
          <Text style={styles.statName}>{capitalize(s.stat.name.replace('-', ' '))}</Text>
          <View style={styles.statBarBg}>
            <View style={[styles.statBar, { width: `${Math.min((s.base_stat / 255) * 100, 100)}%` }]} />
          </View>
          <Text style={styles.statValue}>{s.base_stat}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  container: { alignItems: 'center', padding: 24 },
  image: { width: 200, height: 200 },
  number: { fontSize: 14, color: '#999', marginTop: 8 },
  name: { fontSize: 28, fontWeight: '700', marginTop: 4 },
  types: { flexDirection: 'row', marginTop: 12 },
  info: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 16, gap: 16 },
  infoLabel: { fontSize: 12, color: '#999', width: 60 },
  infoValue: { fontSize: 16, fontWeight: '600', width: 60 },
  sectionTitle: { fontSize: 18, fontWeight: '700', alignSelf: 'flex-start', marginTop: 24, marginBottom: 8 },
  statRow: { flexDirection: 'row', alignItems: 'center', width: '100%', marginVertical: 4 },
  statName: { width: 120, fontSize: 13, color: '#555' },
  statBarBg: { flex: 1, height: 8, backgroundColor: '#eee', borderRadius: 4, overflow: 'hidden' },
  statBar: { height: 8, backgroundColor: '#6C63FF', borderRadius: 4 },
  statValue: { width: 36, textAlign: 'right', fontSize: 13, fontWeight: '600' },
});
