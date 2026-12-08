import { memo } from "react";

import {
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import type { Product } from "../data/products";

import AppText from "@/components/ui/AppText";
import { useAppTheme } from "@/theme/ThemeProvider";
import { spacing } from "@/theme/tokens";

export const ROW_HEIGHT = 80;

type ProductRowProps = {
  product: Product;
  selected: boolean;
  fixedHeight: boolean;
  onSelect: (id: string) => void;
};

function ProductRow({
  product,
  selected,
  fixedHeight,
  onSelect,
}: ProductRowProps) {
  const { colors } = useAppTheme();

  return (
    <Pressable
      onPress={() => onSelect(product.id)}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={
        `${product.name}, ${product.category}, ` +
        `price ${product.price} rupees, ` +
        `stock ${product.stock}`
      }
      style={[
        styles.row,

        fixedHeight
          ? { height: ROW_HEIGHT }
          : { minHeight: ROW_HEIGHT },

        {
          backgroundColor: selected
            ? colors.background
            : colors.surface,

          borderBottomColor: colors.border,

          borderLeftColor: selected
            ? colors.primary
            : "transparent",
        },
      ]}
    >
      <View style={styles.details}>
        <AppText
          weight="700"
          numberOfLines={
            fixedHeight ? 1 : undefined
          }
        >
          {product.name}
        </AppText>

        <AppText
          variant="small"
          color="secondary"
          numberOfLines={
            fixedHeight ? 1 : undefined
          }
        >
          {product.category} · Stock: {product.stock}
        </AppText>
      </View>

      <AppText
        color="primary"
        weight="700"
      >
        ₹{product.price.toLocaleString("en-IN")}
      </AppText>
    </Pressable>
  );
}

export default memo(ProductRow);

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",

    alignItems: "center",
    justifyContent: "space-between",

    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,

    borderBottomWidth: 1,
    borderLeftWidth: 4,

    gap: spacing.md,
  },

  details: {
    flex: 1,
    minWidth: 0,
  },
});