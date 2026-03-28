import './global.css';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StatusBar, Text, TextInput, View } from 'react-native';
import PokemonCard from './components/PokemonCard';
import DetailModal from './components/DetailModal';
import { getIdFromUrl } from './utils/pokemon';

export default function App() {
  const [allPokemon, setAllPokemon] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=151&offset=0')
      .then(r => r.json())
      .then(json => {
        setAllPokemon(json.results);
        setFiltered(json.results);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSearch = useCallback((text) => {
    setSearch(text);
    const q = text.toLowerCase().trim();
    if (!q) { setFiltered(allPokemon); return; }
    setFiltered(allPokemon.filter(p => {
      const id = getIdFromUrl(p.url);
      return p.name.includes(q) || id === q || id.padStart(3, '0') === q;
    }));
  }, [allPokemon]);

  return (
    <View className="flex-1 bg-gray-100">
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View className="bg-white px-4 pt-14 pb-3 border-b border-gray-100">
        <Text className="text-3xl font-extrabold text-gray-900 mb-2">Pokédex</Text>
        <TextInput
          className="bg-gray-100 rounded-xl px-4 py-2 text-base text-gray-900"
          placeholder="Search by name or number…"
          placeholderTextColor="#aaa"
          value={search}
          onChangeText={handleSearch}
          clearButtonMode="while-editing"
        />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#F08030" className="flex-1" />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.name}
          numColumns={2}
          contentContainerStyle={{ padding: 12 }}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          renderItem={({ item }) => (
            <PokemonCard item={item} onPress={setSelectedId} />
          )}
          ListEmptyComponent={
            <Text className="text-center mt-10 text-gray-400 text-base">No Pokémon found.</Text>
          }
        />
      )}

      <DetailModal pokemonId={selectedId} onClose={() => setSelectedId(null)} />
    </View>
  );
}
