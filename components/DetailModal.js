import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { TYPE_COLORS } from '../constants/typeColors';
import { spriteUrl, capitalize } from '../utils/pokemon';
import StatBar from './StatBar';

export default function DetailModal({ pokemonId, onClose }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!pokemonId) return;
    setLoading(true);
    setData(null);
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`)
      .then(r => r.json())
      .then(json => { setData(json); setLoading(false); })
      .catch(() => setLoading(false));
  }, [pokemonId]);

  const mainType = data?.types?.[0]?.type?.name;
  const bgColor = mainType ? TYPE_COLORS[mainType] : '#888';

  return (
    <Modal visible={!!pokemonId} animationType="slide" transparent onRequestClose={onClose}>
      <View className="flex-1 justify-end" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <View className="rounded-t-3xl min-h-[80%] pt-5" style={{ backgroundColor: bgColor }}>

          <Pressable
            className="absolute top-4 right-5 z-10 rounded-full p-1.5"
            style={{ backgroundColor: 'rgba(0,0,0,0.15)' }}
            onPress={onClose}
          >
            <Text className="text-white text-base font-bold">✕</Text>
          </Pressable>

          {loading ? (
            <ActivityIndicator size="large" color="#fff" className="mt-20" />
          ) : data ? (
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Header */}
              <View className="items-center px-5 pb-2">
                <Text className="text-sm font-semibold mt-2" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  #{String(data.id).padStart(3, '0')}
                </Text>
                <Text className="text-white text-3xl font-extrabold mt-0.5">{capitalize(data.name)}</Text>
                <View className="flex-row gap-2 mt-2">
                  {data.types.map(t => (
                    <View key={t.type.name} className="rounded-full px-4 py-1" style={{ backgroundColor: 'rgba(255,255,255,0.3)' }}>
                      <Text className="text-white font-bold text-sm">{capitalize(t.type.name)}</Text>
                    </View>
                  ))}
                </View>
                <Image
                  source={{ uri: data.sprites?.other?.['official-artwork']?.front_default ?? spriteUrl(data.id) }}
                  className="w-44 h-44 mt-2"
                />
              </View>

              {/* Content card */}
              <View className="bg-white rounded-t-3xl px-6 pt-6 pb-10">
                {/* Physical stats */}
                <View className="flex-row justify-around mb-5">
                  <View className="items-center">
                    <Text className="text-base font-bold text-gray-900">{(data.height / 10).toFixed(1)} m</Text>
                    <Text className="text-xs text-gray-400 mt-0.5">Height</Text>
                  </View>
                  <View className="w-px bg-gray-100" />
                  <View className="items-center">
                    <Text className="text-base font-bold text-gray-900">{(data.weight / 10).toFixed(1)} kg</Text>
                    <Text className="text-xs text-gray-400 mt-0.5">Weight</Text>
                  </View>
                  <View className="w-px bg-gray-100" />
                  <View className="items-center">
                    <Text className="text-base font-bold text-gray-900">{data.base_experience ?? '—'}</Text>
                    <Text className="text-xs text-gray-400 mt-0.5">Base XP</Text>
                  </View>
                </View>

                {/* Abilities */}
                <Text className="text-base font-bold text-gray-900 mb-2">Abilities</Text>
                <View className="flex-row flex-wrap gap-2 mb-5">
                  {data.abilities.map(a => (
                    <View
                      key={a.ability.name}
                      className={`rounded-full px-4 py-1 ${a.is_hidden ? 'bg-purple-100' : 'bg-gray-100'}`}
                    >
                      <Text className="text-sm font-semibold text-gray-600">
                        {capitalize(a.ability.name.replace('-', ' '))}
                        {a.is_hidden ? ' (hidden)' : ''}
                      </Text>
                    </View>
                  ))}
                </View>

                {/* Stats */}
                <Text className="text-base font-bold text-gray-900 mb-2">Base Stats</Text>
                {data.stats.map(s => (
                  <StatBar key={s.stat.name} name={s.stat.name} value={s.base_stat} />
                ))}
              </View>
            </ScrollView>
          ) : (
            <Text className="text-white text-center mt-20">Failed to load.</Text>
          )}
        </View>
      </View>
    </Modal>
  );
}
