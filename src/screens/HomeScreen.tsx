import React, { useCallback } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import PokemonCard from '@/components/PokemonCard';
import { usePokemonList } from '@/hooks/usePokemonList';
import type { PokemonListItem } from '@/types/pokemon';
import type { RootStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const { data, isLoading, isError } = usePokemonList(151, 0);

  const handlePress = useCallback(
    (item: PokemonListItem) => {
      navigation.navigate('Detail', { name: item.name });
    },
    [navigation],
  );

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (isError || !data) {
    return (
      <View style={styles.centered}>
        <Text>Failed to load Pokemon. Check your connection.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={data.results}
      keyExtractor={(item) => item.name}
      numColumns={2}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => <PokemonCard item={item} onPress={handlePress} />}
    />
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    padding: 6,
  },
});
