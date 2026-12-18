import {
  checkPermissions,
  requestPermissions,
  type PermissionStatus,
} from '@thirteen-labs/react-native-mediastore';
import { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';

interface SettingsPanelProps {
  visible: boolean;
  onClose: () => void;
}

const PermissionLine = ({ label, value }: { label: string; value: boolean }) => (
  <View className="flex-row items-center justify-between py-1.5">
    <Text className="text-base text-muted">{label}</Text>
    <Text className="text-base font-semibold text-ink">{value ? 'Granted' : 'Not granted'}</Text>
  </View>
);

export const SettingsPanel = ({ visible, onClose }: SettingsPanelProps) => {
  const [status, setStatus] = useState<PermissionStatus | null>(null);

  const loadStatus = () => {
    void checkPermissions().then(setStatus);
  };

  const requestAccess = () => {
    void requestPermissions()
      .then(setStatus)
      .catch(() => {
        void checkPermissions().then(setStatus);
      });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      accessibilityViewIsModal
      onShow={loadStatus}
      onRequestClose={onClose}>
      <View className="flex-1 items-center justify-center bg-ink/40 px-6">
        <View className="w-full max-w-sm rounded-2xl bg-surface p-6">
          <Text accessibilityRole="header" className="text-xl font-bold text-ink">
            Settings
          </Text>
          <Text className="mt-1 text-sm text-muted">Access for the media store probe.</Text>

          <View className="mt-4">
            <PermissionLine label="Overall" value={status?.granted ?? false} />
            <PermissionLine label="Audio" value={status?.audio ?? false} />
            <PermissionLine label="Video" value={status?.video ?? false} />
            <PermissionLine label="Images" value={status?.images ?? false} />
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={requestAccess}
            className="mt-6 min-h-11 items-center justify-center rounded-full bg-accent px-6 py-2.5 active:opacity-80">
            <Text className="text-base font-semibold text-onAccent">Request access</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={onClose}
            className="mt-2 min-h-11 items-center justify-center rounded-full bg-chip px-6 py-2.5 active:bg-line">
            <Text className="text-base font-semibold text-ink">Close</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};
