import { useRef, useState } from "react";

import {
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import Swipeable from
  "react-native-gesture-handler/ReanimatedSwipeable";

import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
} from "react-native-reanimated";

import AppCard from "@/components/ui/AppCard";
import AppText from "@/components/ui/AppText";
import AppButton from "@/components/ui/AppButton";

import { useAppTheme } from "@/theme/ThemeProvider";
import { spacing, radius } from "@/theme/tokens";

type Item = {
  id: string;
  title: string;
  price: number;
};

const initialItems: Item[] = [
  { id: "1", title: "Product 101", price: 1500 },
  { id: "2", title: "Product 102", price: 2500 },
  { id: "3", title: "Product 103", price: 3500 },
];

const entering = FadeIn.duration(250);
const exiting = FadeOut.duration(200);
const layout = LinearTransition.springify();

export default function SwipeDemo() {
  const { colors } = useAppTheme();

  const nextId = useRef(4);

  const [items, setItems] =
    useState<Item[]>(initialItems);

  const removeItem = (id: string) => {
    setItems((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const addItem = () => {
    const id = nextId.current++;

    const newItem: Item = {
      id: String(id),
      title: `Product ${100 + id}`,
      price: 4500,
    };

    setItems((previous) => [
      ...previous,
      newItem,
    ]);
  };

  return (
    <AppCard>
      <AppText variant="title" weight="700">
        Swipe and Layout Animations
      </AppText>

      <AppText color="secondary">
        Swipe left to reveal the delete action.
      </AppText>

      {items.map((item) => (
        <Animated.View
          key={item.id}
          entering={entering}
          exiting={exiting}
          layout={layout}
          style={styles.itemContainer}
        >
          <Swipeable
            friction={2}
            rightThreshold={40}
            overshootRight={false}

            renderRightActions={() => (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={
                  `Delete ${item.title}`
                }
                onPress={() => removeItem(item.id)}
                style={[
                  styles.deleteAction,
                  {
                    backgroundColor: colors.danger,
                  },
                ]}
              >
                <AppText
                  weight="700"
                  style={{
                    color: colors.onDanger,
                  }}
                >
                  Delete
                </AppText>
              </Pressable>
            )}
          >
            <View
              style={[
                styles.row,

                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <View style={{ flex: 1 }}>
                <AppText weight="700">
                  {item.title}
                </AppText>

                <AppText color="secondary">
                  ₹{item.price}
                </AppText>
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel={
                  `Remove ${item.title}`
                }
                onPress={() => removeItem(item.id)}
                style={styles.removeButton}
              >
                <AppText
                  variant="small"
                  color="danger"
                >
                  Remove
                </AppText>
              </Pressable>
            </View>
          </Swipeable>
        </Animated.View>
      ))}

      {items.length === 0 && (
        <AppText color="secondary">
          No products remaining.
        </AppText>
      )}

      <AppButton
        title="Add Product"
        onPress={addItem}
      />

      <AppButton
        title="Reset Products"
        variant="outline"
        onPress={() => {
          setItems(initialItems);
        }}
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    borderRadius: radius.md,
    overflow: "hidden",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    padding: spacing.lg,

    borderWidth: 1,
    borderRadius: radius.md,
    gap: spacing.sm,
  },

  deleteAction: {
    minWidth: 85,
    paddingHorizontal: spacing.md,

    alignItems: "center",
    justifyContent: "center",
  },

  removeButton: {
    minHeight: 48,
    minWidth: 48,
    justifyContent: "center",
  },
});