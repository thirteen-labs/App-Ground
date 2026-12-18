import { Pressable, Text, View } from 'react-native';

interface MediaDetailProps {
  item: {
    id: string;
    title: string;
    subtitle: string;
    details: { label: string; value: string }[];
  };
  onClose: () => void;
}

export const MediaDetail = ({ item, onClose }: MediaDetailProps) => (
  <View className="flex-1 bg-surface">
    <View className="flex-row items-center justify-between border-b border-line bg-surface px-5 py-4">
      <Pressable accessibilityRole="button" onPress={onClose} className="min-h-11">
        <Text className="text-base font-semibold text-ink">Close</Text>
      </Pressable>
      <Text accessibilityRole="header" className="text-xl font-bold text-ink">
        {item.title}
      </Text>
      <View style={{ width: 44 }} />
    </View>

    <View className="flex-1 px-5 py-4">
      <Text className="mb-4 text-base text-muted">{item.subtitle}</Text>

      <View className="space-y-3">
        {item.details.map((detail, index) => (
          <View key={index} className="border-b border-line pb-3">
            <Text className="text-sm text-muted">{detail.label}</Text>
            <Text className="mt-1 text-base font-medium text-ink">{detail.value}</Text>
          </View>
        ))}
      </View>
    </View>
  </View>
);
