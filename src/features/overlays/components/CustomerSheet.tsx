import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  BackHandler,
  Keyboard,
  StyleSheet,
} from "react-native";

import {
  BottomSheetModal,
  BottomSheetBackdrop,
  BottomSheetScrollView,
  BottomSheetTextInput,
  type BottomSheetBackdropProps,
} from "@gorhom/bottom-sheet";

import {
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import AppText from "@/components/ui/AppText";
import AppButton from "@/components/ui/AppButton";

import { useAppTheme } from "@/theme/ThemeProvider";
import { spacing, radius } from "@/theme/tokens";

export type Customer = {
  name: string;
  phone: string;
};

type CustomerSheetProps = {
  onSave: (customer: Customer) => void;
};

export default function CustomerSheet({
  onSave,
}: CustomerSheetProps) {
  const { colors } = useAppTheme();

  const insets = useSafeAreaInsets();

  const sheetRef = useRef<BottomSheetModal>(null);

  const snapPoints = useMemo(
    () => ["50%", "90%"],
    []
  );

  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const openSheet = () => {
    setName("");
    setPhone("");
    setError("");

    setIsOpen(true);
    sheetRef.current?.present();
  };

  const closeSheet = () => {
    Keyboard.dismiss();
    sheetRef.current?.dismiss();
  };

  useEffect(() => {
    if (!isOpen) return;

    const subscription =
      BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          Keyboard.dismiss();
          sheetRef.current?.dismiss();
          return true;
        }
      );

    return () => subscription.remove();
  }, [isOpen]);

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior="close"
        opacity={0.5}
      />
    ),
    []
  );

  const handleSave = () => {
    if (!name.trim()) {
      setError("Please enter customer name.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }

    onSave({
      name: name.trim(),
      phone,
    });

    closeSheet();
  };

  return (
    <>
      <AppButton
        title="Open Customer Bottom Sheet"
        onPress={openSheet}
      />

      <BottomSheetModal
        ref={sheetRef}
        index={0}
        snapPoints={snapPoints}

        enableDynamicSizing={false}
        enablePanDownToClose

        backdropComponent={renderBackdrop}

        keyboardBehavior="interactive"
        keyboardBlurBehavior="restore"
        enableBlurKeyboardOnGesture
        android_keyboardInputMode="adjustResize"

        topInset={insets.top}

        onDismiss={() => {
          setIsOpen(false);
        }}

        backgroundStyle={{
          backgroundColor: colors.surface,
        }}

        handleIndicatorStyle={{
          backgroundColor: colors.textSecondary,
        }}
      >
        <BottomSheetScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.content,
            {
              paddingBottom:
                insets.bottom + spacing.xl,
            },
          ]}
        >
          <AppText
            variant="title"
            weight="700"
          >
            Add Customer
          </AppText>

          <AppText color="secondary">
            Enter the customer information.
          </AppText>

          <AppText
            variant="small"
            weight="600"
          >
            Customer Name
          </AppText>

          <BottomSheetTextInput
            value={name}
            onChangeText={setName}
            placeholder="Enter customer name"
            placeholderTextColor={
              colors.placeholder
            }
            accessibilityLabel="Customer name"
            autoCapitalize="words"

            style={[
              styles.input,
              {
                color: colors.text,
                backgroundColor: colors.background,
                borderColor: colors.border,
              },
            ]}
          />

          <AppText
            variant="small"
            weight="600"
          >
            Phone Number
          </AppText>

          <BottomSheetTextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter phone number"
            placeholderTextColor={
              colors.placeholder
            }
            accessibilityLabel="Phone number"
            keyboardType="phone-pad"
            maxLength={10}

            style={[
              styles.input,
              {
                color: colors.text,
                backgroundColor: colors.background,
                borderColor: colors.border,
              },
            ]}
          />

          {!!error && (
            <AppText
              color="danger"
              variant="small"
              accessibilityLiveRegion="polite"
            >
              {error}
            </AppText>
          )}

          <AppButton
            title="Save Customer"
            onPress={handleSave}
          />

          <AppButton
            title="Expand Sheet"
            variant="secondary"
            onPress={() =>
              sheetRef.current?.expand()
            }
          />

          <AppButton
            title="Collapse Sheet"
            variant="outline"
            onPress={() =>
              sheetRef.current?.collapse()
            }
          />

          <AppButton
            title="Cancel"
            variant="ghost"
            onPress={closeSheet}
          />
        </BottomSheetScrollView>
      </BottomSheetModal>
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.xl,
    gap: spacing.md,
  },

  input: {
    minHeight: 50,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontSize: 16,
  },
});