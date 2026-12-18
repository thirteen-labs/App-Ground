import { MagnifierIcon, SettingsIcon } from '@solar-icons/react-native/linear';
import { Pressable, Text, View } from 'react-native';

import { colors, iconSize } from '@/theme/tokens';

interface HomeHeaderProps {
  title: string;
  onSearch?: () => void;
  onSettings?: () => void;
}

export const HomeHeader = ({ title, onSearch, onSettings }: HomeHeaderProps) => (
  <View className="border-b border-line bg-surface px-5 pb-3 pt-4">
    <Text accessibilityRole="header" className="text-3xl font-bold tracking-tight text-ink">
      {title}
    </Text>

    <View className="mt-3 flex-row items-center justify-end gap-2">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Search"
        onPress={onSearch}
        className="h-11 w-11 items-center justify-center rounded-full bg-chip active:bg-line">
        <MagnifierIcon size={iconSize} color={colors.ink} />
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Settings"
        onPress={onSettings}
        className="h-11 w-11 items-center justify-center rounded-full bg-chip active:bg-line">
        <SettingsIcon size={iconSize} color={colors.ink} />
      </Pressable>
    </View>
  </View>
);
