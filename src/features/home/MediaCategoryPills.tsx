import { Pressable, Text, View } from 'react-native';

export type MediaCategory = 'music' | 'videos' | 'folders';

interface MediaCategoryPillsProps {
  selected: MediaCategory;
  onSelect: (category: MediaCategory) => void;
}

const categories: readonly { id: MediaCategory; label: string }[] = [
  { id: 'music', label: 'Music' },
  { id: 'videos', label: 'Videos' },
  { id: 'folders', label: 'Folders' },
];

export const MediaCategoryPills = ({ selected, onSelect }: MediaCategoryPillsProps) => (
  <View className="flex-row flex-wrap gap-3 px-5 py-4">
    {categories.map(({ id, label }) => {
      const isSelected = id === selected;

      return (
        <Pressable
          key={id}
          accessibilityRole="button"
          accessibilityState={{ selected: isSelected }}
          onPress={() => onSelect(id)}
          className={`min-h-11 min-w-24 items-center justify-center rounded-full px-5 py-2.5 ${
            isSelected ? 'bg-accent' : 'bg-chip'
          }`}>
          <Text className={`text-base font-semibold ${isSelected ? 'text-onAccent' : 'text-ink'}`}>
            {label}
          </Text>
        </Pressable>
      );
    })}
  </View>
);
