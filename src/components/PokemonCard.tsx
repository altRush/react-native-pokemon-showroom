import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { PokemonListItem } from '@/types/pokemon';
import { capitalize, getIdFromUrl, getSpriteUrl } from '@/utils/pokemon';

interface Props {
  item: PokemonListItem;
  onPress: (item: PokemonListItem) => void;
}

function PokemonCard({ item, onPress }: Props) {
  const id = getIdFromUrl(item.url);
  const sprite = getSpriteUrl(item);

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(item)} activeOpacity={0.7}>
      <Image source={{ uri: sprite }} style={styles.image} />
      <Text style={styles.number}>#{String(id).padStart(3, '0')}</Text>
      <Text style={styles.name}>{capitalize(item.name)}</Text>
    </TouchableOpacity>
  );
}

export default React.memo(PokemonCard);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    alignItems: 'center',
    padding: 12,
  },
  image: {
    width: 96,
    height: 96,
  },
  number: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
});
