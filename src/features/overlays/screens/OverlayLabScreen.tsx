import { useState } from "react";

import {
  Alert,
  Keyboard,
  StyleSheet,
} from "react-native";

import { Stack } from "expo-router";

import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import {
  KeyboardAwareScrollView,
} from "react-native-keyboard-controller";

import CustomerSheet, {
  type Customer,
} from "../components/CustomerSheet";

import AppText from "@/components/ui/AppText";
import AppButton from "@/components/ui/AppButton";
import AppInput from "@/components/ui/AppInput";
import AppCard from "@/components/ui/AppCard";

import ConfirmDialog from
  "@/components/ui/ConfirmDialog";

import { useAppTheme } from "@/theme/ThemeProvider";
import { spacing } from "@/theme/tokens";

export default function OverlayLabScreen() {
  const { colors } = useAppTheme();

  const insets = useSafeAreaInsets();

  const [customer, setCustomer] =
    useState<Customer | null>(null);

  const [confirmVisible, setConfirmVisible] =
    useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !address.trim()
    ) {
      setError("Please complete all fields.");
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      setError("Please enter a valid email.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Enter a valid phone number.");
      return;
    }

    setError("");

    Keyboard.dismiss();

    Alert.alert(
      "Success",
      "Registration form submitted."
    );
  };

  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <Stack.Screen
        options={{
          title: "Forms & Overlays",
          headerShown: true,
        }}
      />

      <KeyboardAwareScrollView
        bottomOffset={20}
        keyboardShouldPersistTaps="handled"

        contentContainerStyle={styles.content}
      >
        <AppText
          variant="heading"
          weight="800"
        >
          Overlay Lab
        </AppText>

        <AppText color="secondary">
          Bottom sheets, dialogs, keyboards
          and safe areas.
        </AppText>

        <AppCard>
          <AppText
            variant="title"
            weight="700"
          >
            Bottom Sheet
          </AppText>

          <CustomerSheet
            onSave={setCustomer}
          />

          {customer && (
            <AppCard>
              <AppText
                weight="700"
                color="primary"
              >
                {customer.name}
              </AppText>

              <AppText color="secondary">
                {customer.phone}
              </AppText>

              <AppButton
                title="Delete Customer"
                variant="danger"
                onPress={() =>
                  setConfirmVisible(true)
                }
              />
            </AppCard>
          )}
        </AppCard>

        <AppCard>
          <AppText
            variant="title"
            weight="700"
          >
            Native Alert
          </AppText>

          <AppButton
            title="Show Native Alert"
            variant="outline"
            onPress={() =>
              Alert.alert(
                "MobileLab",
                "This is a native alert dialog."
              )
            }
          />
        </AppCard>

        <AppCard>
          <AppText
            variant="title"
            weight="700"
          >
            Safe Area Inspector
          </AppText>

          <AppText color="secondary">
            Top: {insets.top} dp
          </AppText>

          <AppText color="secondary">
            Bottom: {insets.bottom} dp
          </AppText>

          <AppText color="secondary">
            Left: {insets.left} dp
          </AppText>

          <AppText color="secondary">
            Right: {insets.right} dp
          </AppText>
        </AppCard>

        <AppCard>
          <AppText
            variant="title"
            weight="700"
          >
            Keyboard-Aware Form
          </AppText>

          <AppInput
            label="Full Name"
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />

          <AppInput
            label="Email"
            placeholder="Enter email address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <AppInput
            label="Phone Number"
            placeholder="Enter phone number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            maxLength={10}
          />

          <AppInput
            label="Address"
            placeholder="Enter your address"
            value={address}
            onChangeText={setAddress}
            multiline
            textAlignVertical="top"
            style={{
              minHeight: 110,
            }}
          />

          {!!error && (
            <AppText
              variant="small"
              color="danger"
              accessibilityLiveRegion="polite"
            >
              {error}
            </AppText>
          )}

          <AppButton
            title="Submit Form"
            onPress={handleSubmit}
          />

          <AppButton
            title="Dismiss Keyboard"
            variant="ghost"
            onPress={() => Keyboard.dismiss()}
          />
        </AppCard>
      </KeyboardAwareScrollView>

      <ConfirmDialog
        visible={confirmVisible}
        title="Delete Customer?"
        description={
          "Are you sure you want to remove this customer record?"
        }
        confirmText="Delete Customer"
        destructive

        onCancel={() =>
          setConfirmVisible(false)
        }

        onConfirm={() => {
          setCustomer(null);
          setConfirmVisible(false);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    padding: spacing.lg,
    gap: spacing.xl,

    width: "100%",
    maxWidth: 800,
    alignSelf: "center",
  },
});