import { useRouter } from "expo-router";
import { Button } from "react-native";

import Screen from "@/components/ui/Screen";

export default function ModalScreen() {
  const router = useRouter();

  const closeModal = () => {
    if (router.canDismiss()) {
      router.dismiss();
    } else {
      router.replace("/");
    }
  };

  return (
    <Screen
      title="Quick Actions"
      description="This screen is presented as a modal."
    >
      <Button
        title="Close Modal"
        onPress={closeModal}
      />
    </Screen>
  );
}