import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  FlatList,
  SectionList,
  StyleSheet,
  View,
  useWindowDimensions,
  type ListRenderItem,
} from "react-native";

import { Stack } from "expo-router";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  PRODUCTS,
  categories,
  type Product,
} from "../data/products";

import ProductRow, {
  ROW_HEIGHT,
} from "../components/ProductRow";

import AppText from "@/components/ui/AppText";
import AppInput from "@/components/ui/AppInput";
import AppButton from "@/components/ui/AppButton";

import { useAppTheme } from "@/theme/ThemeProvider";
import { spacing } from "@/theme/tokens";

const PAGE_SIZE = 50;

type ListMode = "flat" | "section";

type ProductSection = {
  title: string;
  data: Product[];
};

const keyExtractor = (item: Product) =>
  item.id;

const getItemLayout = (
  _: ArrayLike<Product> | null | undefined,
  index: number
) => ({
  length: ROW_HEIGHT,
  offset: ROW_HEIGHT * index,
  index,
});

export default function ListLabScreen() {
  const { colors } = useAppTheme();

  const { fontScale, width } =
    useWindowDimensions();

  const fixedHeight =
    fontScale <= 1.2 && width >= 320;

  const listRef = useRef<FlatList<Product>>(null);

  const refreshTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  const [mode, setMode] =
    useState<ListMode>("flat");

  const [query, setQuery] = useState("");

  const [limit, setLimit] =
    useState(PAGE_SIZE);

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const [refreshing, setRefreshing] =
    useState(false);

  // Search the complete dataset.
  const filteredProducts = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) return PRODUCTS;

    return PRODUCTS.filter((product) =>
      product.name.toLowerCase().includes(search)
      ||
      product.category.toLowerCase().includes(search)
    );
  }, [query]);

  // Local pagination.
  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, limit),
    [filteredProducts, limit]
  );

  const hasMore =
    visibleProducts.length <
    filteredProducts.length;

  // Group products for SectionList.
  const sections = useMemo<ProductSection[]>(
    () =>
      categories
        .map((category) => ({
          title: category,

          data: visibleProducts.filter(
            (product) =>
              product.category === category
          ),
        }))
        .filter(
          (section) => section.data.length > 0
        ),
    [visibleProducts]
  );

  const handleSelect = useCallback(
    (id: string) => {
      setSelectedId((previous) =>
        previous === id ? null : id
      );
    },
    []
  );

  const renderItem: ListRenderItem<Product> =
    useCallback(
      ({ item }) => (
        <ProductRow
          product={item}
          fixedHeight={fixedHeight}
          selected={item.id === selectedId}
          onSelect={handleSelect}
        />
      ),
      [selectedId, fixedHeight, handleSelect]
    );

  const loadMore = useCallback(() => {
    if (!hasMore || refreshing) return;

    setLimit((previous) =>
      Math.min(
        previous + PAGE_SIZE,
        filteredProducts.length
      )
    );
  }, [
    hasMore,
    refreshing,
    filteredProducts.length,
  ]);

  const handleSearch = (value: string) => {
    setQuery(value);
    setLimit(PAGE_SIZE);

    listRef.current?.scrollToOffset({
      offset: 0,
      animated: false,
    });
  };

  const handleRefresh = () => {
    if (refreshTimer.current !== null) return;

    setRefreshing(true);

    // Simulated refresh operation.
    refreshTimer.current = setTimeout(() => {
      refreshTimer.current = null;

      setLimit(PAGE_SIZE);
      setSelectedId(null);
      setRefreshing(false);
    }, 800);
  };

  useEffect(() => {
    return () => {
      if (refreshTimer.current !== null) {
        clearTimeout(refreshTimer.current);
      }
    };
  }, []);

  const scrollToMiddle = () => {
    if (
      !fixedHeight ||
      visibleProducts.length === 0
    ) {
      return;
    }

    listRef.current?.scrollToIndex({
      index: Math.floor(
        visibleProducts.length / 2
      ),
      animated: true,
      viewPosition: 0.5,
    });
  };

  const renderEmpty = () => (
    <View style={styles.message}>
      <AppText
        variant="subtitle"
        weight="700"
      >
        No products found
      </AppText>

      <AppText color="secondary">
        Try another search term.
      </AppText>
    </View>
  );

  const renderFooter = () => {
    if (visibleProducts.length === 0) {
      return null;
    }

    return (
      <View style={styles.message}>
        {hasMore ? (
          <AppButton
            title="Load More Products"
            variant="outline"
            onPress={loadMore}
            disabled={refreshing}
          />
        ) : (
          <AppText color="secondary">
            All matching products loaded
          </AppText>
        )}
      </View>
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
          title: "List Performance Lab",
          headerShown: true,
        }}
      />

      <View style={styles.toolbar}>
        <AppInput
          label="Search Products"
          placeholder="Name or category"
          value={query}
          onChangeText={handleSearch}
          autoCorrect={false}
        />

        <View style={styles.actions}>
          <View style={styles.action}>
            <AppButton
              title="FlatList"
              variant={
                mode === "flat"
                  ? "primary"
                  : "outline"
              }
              onPress={() => setMode("flat")}
            />
          </View>

          <View style={styles.action}>
            <AppButton
              title="SectionList"
              variant={
                mode === "section"
                  ? "primary"
                  : "outline"
              }
              onPress={() => setMode("section")}
            />
          </View>
        </View>

        <AppText
          variant="small"
          color="secondary"
        >
          Loaded: {visibleProducts.length}
          {" / "}
          {filteredProducts.length}
        </AppText>

        <View style={styles.actions}>
          <View style={styles.action}>
            <AppButton
              title="Load All"
              variant="secondary"
              disabled={!hasMore || refreshing}
              onPress={() =>
                setLimit(filteredProducts.length)
              }
            />
          </View>

          {mode === "flat" && (
            <View style={styles.action}>
              <AppButton
                title="Jump to Middle"
                variant="outline"
                disabled={
                  !fixedHeight ||
                  visibleProducts.length === 0
                }
                onPress={scrollToMiddle}
              />
            </View>
          )}
        </View>
      </View>

      {mode === "flat" ? (
        <FlatList
          ref={listRef}
          style={styles.list}

          data={visibleProducts}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          extraData={selectedId}

          getItemLayout={
            fixedHeight
              ? getItemLayout
              : undefined
          }

          initialNumToRender={12}
          maxToRenderPerBatch={10}
          updateCellsBatchingPeriod={50}
          windowSize={7}

          onEndReached={loadMore}
          onEndReachedThreshold={0.5}

          refreshing={refreshing}
          onRefresh={handleRefresh}

          keyboardShouldPersistTaps="handled"

          ListEmptyComponent={renderEmpty}
          ListFooterComponent={renderFooter}
        />
      ) : (
        <SectionList<Product, ProductSection>
          style={styles.list}

          sections={sections}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          extraData={selectedId}

          stickySectionHeadersEnabled

          renderSectionHeader={({ section }) => (
            <View
              style={[
                styles.sectionHeader,
                {
                  backgroundColor:
                    colors.background,

                  borderBottomColor:
                    colors.border,
                },
              ]}
            >
              <AppText
                weight="700"
                color="primary"
              >
                {section.title}
                {" "}
                ({section.data.length})
              </AppText>
            </View>
          )}

          initialNumToRender={12}
          windowSize={7}

          onEndReached={loadMore}
          onEndReachedThreshold={0.5}

          refreshing={refreshing}
          onRefresh={handleRefresh}

          keyboardShouldPersistTaps="handled"

          ListEmptyComponent={renderEmpty}
          ListFooterComponent={renderFooter}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  toolbar: {
    padding: spacing.lg,
    gap: spacing.md,
  },

  actions: {
    flexDirection: "row",
    gap: spacing.sm,
  },

  action: {
    flex: 1,
  },

  list: {
    flex: 1,
  },

  message: {
    padding: spacing.xl,
    gap: spacing.sm,
  },

  sectionHeader: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
});