import {
  Modal,
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import AppText from "./AppText";
import AppButton from "./AppButton";

import { useAppTheme } from "@/theme/ThemeProvider";
import { radius, spacing } from "@/theme/tokens";

type ConfirmDialogProps = {
  visible: boolean;

  title: string;
  description: string;

  confirmText?: string;
  cancelText?: string;

  destructive?: boolean;
  loading?: boolean;

  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmDialog({
  visible,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  destructive = false,
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const { colors } = useAppTheme();

  const handleClose = () => {
    if (!loading) {
      onCancel();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <SafeAreaView style={styles.container}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={handleClose}
          accessible={false}
        />

        <View
          accessibilityViewIsModal
          style={[
            styles.dialog,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <AppText
            variant="title"
            weight="700"
            accessibilityRole="header"
          >
            {title}
          </AppText>

          <AppText color="secondary">
            {description}
          </AppText>

          <AppButton
            title={confirmText}
            variant={
              destructive ? "danger" : "primary"
            }
            loading={loading}
            onPress={onConfirm}
          />

          <AppButton
            title={cancelText}
            variant="outline"
            disabled={loading}
            onPress={handleClose}
          />
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "rgba(0,0,0,0.55)",

    alignItems: "center",
    justifyContent: "center",

    padding: spacing.xl,
  },

  dialog: {
    width: "100%",
    maxWidth: 420,

    borderRadius: radius.xl,
    borderWidth: 1,

    padding: spacing.xl,
    gap: spacing.lg,
  },
});