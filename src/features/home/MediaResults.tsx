import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native';

import { colors, spacing } from '@/theme/tokens';

import type { MediaRow } from './mediaProbe';
import type { ProbeState } from './useMediaProbe';

interface MediaResultsProps {
  state: ProbeState;
  onRetry: () => void;
  onRequestAccess: () => void;
  onRowPress?: (row: MediaRow) => void;
}

export const MediaResults = ({
  state,
  onRetry,
  onRequestAccess,
  onRowPress,
}: MediaResultsProps) => {
  const renderRow = ({ item }: { item: MediaRow }) => (
    <Pressable
      accessibilityRole={onRowPress ? 'button' : undefined}
      onPress={() => onRowPress?.(item)}
      className="border-b border-line px-5 py-3">
      <Text className="text-base font-semibold text-ink">{item.title}</Text>
      <Text className="mt-1 text-sm text-muted">{item.detail}</Text>
    </Pressable>
  );
  if (state.status === 'loading') {
    return (
      <View className="flex-1 items-center justify-center gap-3">
        <ActivityIndicator color={colors.accent} />
        <Text className="text-base text-muted">Reading the media store...</Text>
      </View>
    );
  }

  if (state.status === 'error') {
    const needsPermission = state.error.code === 'PERMISSION_DENIED';

    return (
      <View className="flex-1 items-center justify-center gap-4 px-8">
        <Text className="text-base font-semibold text-ink">Could not load this category</Text>
        <Text className="text-center text-sm leading-5 text-muted">{state.error.message}</Text>

        {needsPermission ? (
          <Pressable
            accessibilityRole="button"
            onPress={onRequestAccess}
            className="min-h-11 items-center justify-center rounded-full bg-accent px-6 py-2.5 active:opacity-80">
            <Text className="text-base font-semibold text-onAccent">Request access</Text>
          </Pressable>
        ) : null}

        <Pressable
          accessibilityRole="button"
          onPress={onRetry}
          className="min-h-11 items-center justify-center rounded-full bg-chip px-6 py-2.5 active:bg-line">
          <Text className="text-base font-semibold text-ink">Try again</Text>
        </Pressable>
      </View>
    );
  }

  if (state.rows.length === 0) {
    return (
      <View className="flex-1 items-center justify-center px-8">
        <Text className="text-center text-base leading-6 text-muted">
          Nothing here yet. Add a file to your device and try again.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={state.rows}
      keyExtractor={(item) => item.id}
      renderItem={renderRow}
      contentContainerStyle={{ paddingBottom: spacing.listBottom }}
    />
  );
};
