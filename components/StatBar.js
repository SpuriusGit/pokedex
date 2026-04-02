import { Text, View } from 'react-native';
import { STAT_LABELS } from '../constants/statLabels';

export default function StatBar({ name, value }) {
  const pct = Math.min(value / 255, 1);
  const color = pct > 0.6 ? '#4CAF50' : pct > 0.35 ? '#FFC107' : '#F44336';
  return (
    <View className="flex-row items-center mb-2">
      <Text className="w-16 text-xs font-bold text-gray-400">{STAT_LABELS[name] ?? name}</Text>
      <Text className="w-8 text-sm font-semibold text-gray-900 text-right mr-2">{value}</Text>
      <View className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <View style={{ width: `${pct * 100}%`, backgroundColor: color, height: '100%', borderRadius: 9999 }} />
      </View>
    </View>
  );
}
