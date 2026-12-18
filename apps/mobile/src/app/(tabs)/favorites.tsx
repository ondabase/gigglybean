import type { Joke } from "@/lib/jokes"

import { cn } from "cn"
import { useMemo } from "react"
import { SymbolView } from "expo-symbols"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { FlatList, Pressable, View } from "react-native"

import { Text } from "@/components/ui/text"

import { findJoke } from "@/lib/jokes"
import { toggleFavorite, useFavoriteIds } from "@/lib/favorites"

function FavoriteJokeCard({ joke }: { joke: Joke }) {
  const setup = joke.lines.slice(0, -1)
  const punchline = joke.lines.at(-1)
  return (
    <View className={cn(
      "flex-row items-start gap-x-3 rounded-3xl border-2 border-neutral-200",
      "bg-white px-4.5 pt-4 pb-4",
    )}
    >
      <View className="flex-1 gap-y-2">
        {setup.map(line => (
          <View key={line.tell} className="gap-y-1">
            <Text className="font-nunito font-black text-lg text-neutral-900">
              {line.tell}
            </Text>
            {line.reply !== undefined ? (
              <Text className="font-nunito font-bold text-base text-violet-500">
                {line.reply}
              </Text>
            ) : null}
          </View>
        ))}
        {punchline ? (
          <View className="self-start rounded-2xl bg-amber-400 px-3 pt-2 pb-1.75">
            <Text className="font-nunito font-black text-lg text-neutral-900">
              {punchline.tell}
            </Text>
          </View>
        ) : null}
      </View>
      <Pressable
        role="button"
        aria-label="Remove from favorites"
        onPress={() => toggleFavorite(joke.id)}
        hitSlop={8}
        className="size-8 items-center justify-center active:opacity-60"
      >
        <SymbolView
          name={{ ios: "heart.fill", android: "favorite" }}
          size={24}
          tintColor="#F43F5E"
        />
      </Pressable>
    </View>
  )
}

function EmptyState() {
  return (
    <View className="flex-1 items-center gap-y-3 px-10">
      <SymbolView
        name={{ ios: "heart", android: "favorite_border" }}
        size={40}
        tintColor="#A3A3A3"
      />
      <Text className="text-center font-nunito font-medium text-neutral-600">
        No favorites yet.
        {"\n"}
        Tap the heart on a joke to save it here.
      </Text>
    </View>
  )
}

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets()
  const favoriteIds = useFavoriteIds()

  const jokes = useMemo(
    () => favoriteIds
      .map(findJoke)
      .filter((joke): joke is Joke => joke !== undefined),
    [favoriteIds],
  )

  return (
    <View className="flex-1 bg-[#FAF9F5]">
      <View
        className="px-0"
        style={{ paddingTop: insets.top + 8 }}
      >
        <View className="pb-4 items-center">
          <Text
            accessibilityRole="header"
            className="font-nunito font-black text-2xl text-neutral-900"
          >
            Favorites
          </Text>
        </View>
        <View className="h-px bg-neutral-200" />
      </View>
      <FlatList
        data={jokes}
        keyExtractor={joke => joke.id}
        renderItem={({ item }) => <FavoriteJokeCard joke={item} />}
        ItemSeparatorComponent={() => <View className="h-4" />}
        ListEmptyComponent={EmptyState}
        contentContainerClassName="grow px-6 pt-5 pb-6"
        contentInsetAdjustmentBehavior="automatic"
      />
    </View>
  )
}
