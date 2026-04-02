import { Image, Text, TouchableOpacity } from 'react-native';
import { getIdFromUrl, spriteUrl, capitalize } from '../utils/pokemon';

export default function PokemonCard({ item, onPress }) {
  const id = getIdFromUrl(item.url);
  return (
    <TouchableOpacity
      className="w-[48%] bg-white rounded-2xl items-center py-4 mb-3 shadow-sm"
      onPress={() => onPress(id)}
    >
      <Image source={{ uri: spriteUrl(id) }} className="w-24 h-24" />
      <Text className="text-xs text-gray-400 mt-1">#{id.padStart(3, '0')}</Text>
      <Text className="text-sm font-semibold text-gray-900 mt-0.5">{capitalize(item.name)}</Text>
    </TouchableOpacity>
  );
}
