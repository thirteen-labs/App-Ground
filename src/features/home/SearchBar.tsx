import { Pressable, Text, TextInput, View } from 'react-native';

import { colors } from '@/theme/tokens';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
}

export const SearchBar = ({ value, onChange, onSubmit, onCancel }: SearchBarProps) => (
  <View className="flex-row items-center gap-2 px-5 py-4">
    <TextInput
      accessibilityLabel="Search media"
      autoFocus
      className="min-h-11 flex-1 rounded-full bg-chip px-4 text-base text-ink"
      onChangeText={onChange}
      onSubmitEditing={onSubmit}
      placeholder="Search your media"
      placeholderTextColor={colors.muted}
      returnKeyType="search"
      value={value}
    />

    <Pressable
      accessibilityRole="button"
      onPress={onCancel}
      className="min-h-11 items-center justify-center rounded-full bg-chip px-4 py-2.5 active:bg-line">
      <Text className="text-base font-semibold text-ink">Cancel</Text>
    </Pressable>
  </View>
);
