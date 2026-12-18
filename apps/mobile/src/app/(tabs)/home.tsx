import type { Joke } from "@/lib/jokes"

import { cn } from "cn"
import { useMemo } from "react"
import { Image } from "expo-image"
import { SymbolView } from "expo-symbols"
import { Link, router } from "expo-router"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { Pressable, ScrollView, StyleSheet, View } from "react-native"

import { Text } from "@/components/ui/text"
import { Button } from "@/components/ui/button"

import { useToday } from "@/hooks/use-today"
import { useFavoriteIds } from "@/lib/favorites"
import { resetOnboarding } from "@/lib/onboarding"
import { resetAvatar, useAvatar } from "@/lib/avatars"
import { findJoke, jokeOfTheDay } from "@/lib/jokes"
import { resetStreak, useStreak } from "@/lib/streak"

const MAX_FAVORITES_PREVIEW = 6

const AVATAR_SIZE = 56
const AVATAR_ZOOM = 1.3

const styles = StyleSheet.create({
  button: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: 2,
    borderColor: "#FFFFFF",
    backgroundColor: "#FFFFFF",
    boxShadow: "0 4px 14px rgba(0, 0, 0, 0.12)",
  },
  clip: {
    flex: 1,
    borderRadius: AVATAR_SIZE / 2,
    overflow: "hidden",
  },
  image: {
    position: "absolute",
    top: 0,
    left: (AVATAR_SIZE - 6) * (1 - AVATAR_ZOOM) / 2,
    width: (AVATAR_SIZE - 6) * AVATAR_ZOOM,
    height: (AVATAR_SIZE - 6) * AVATAR_ZOOM,
  },
})

function AvatarButton() {
  const avatar = useAvatar()

  if (!avatar) {
    return null
  }

  return (
    <View>
      <Link href="/avatar" asChild>
        <Pressable
          aria-label={`Change avatar (${avatar.role} ${avatar.name})`}
          style={styles.button}
          className="active:opacity-85"
        >
          <View style={styles.clip}>
            <Image
              source={avatar.source}
              contentFit="cover"
              style={styles.image}
            />
          </View>
        </Pressable>
      </Link>
    </View>
  )
}

function openJoke(jokeId: string) {
  router.navigate({
    pathname: "/jokes",
    params: { jokeId },
  })
}

function StreakBadge({ count }: { count: number }) {
  const active = count > 0
  return (
    <View
      aria-label={`${count} day streak`}
      className={cn(
        "h-10 flex-row items-center gap-x-1.5 rounded-full border-2 px-3",
        active
          ? "border-orange-200 bg-orange-50"
          : "border-neutral-200 bg-white",
      )}
    >
      <SymbolView
        name={{ ios: "flame.fill", android: "local_fire_department" }}
        size={18}
        tintColor={active ? "#F97316" : "#D4D4D4"}
      />
      <Text className={cn(
        "font-nunito font-black text-lg pt-0.5",
        active ? "text-orange-500" : "text-neutral-400",
      )}
      >
        {count}
      </Text>
    </View>
  )
}

function JokeOfTheDay({
  joke,
  seenToday,
  streak,
}: {
  joke: Joke
  seenToday: boolean
  streak: number
}) {
  const setup = joke.lines[0]?.tell
  const punchline = joke.lines.at(-1)?.tell
  return (
    <View className={cn(
      "gap-y-5 rounded-3xl border-2 px-5 pt-5 pb-5",
      seenToday
        ? "border-neutral-200 bg-white"
        : "border-b-6 border-neutral-900 bg-amber-400",
    )}
    >
      <View className="flex-row items-center justify-between gap-x-2">
        <View className="flex-row items-center gap-x-2">
          <SymbolView
            name={{ ios: "sparkles", android: "auto_awesome" }}
            size={16}
            tintColor={seenToday ? "#A3A3A3" : "#171717"}
          />
          <Text className={cn(
            "pr-2", // Help text not to be cut when `uppercase` is applied.
            "text-sm font-bold uppercase tracking-wide",
            seenToday ? "text-neutral-400" : "text-neutral-900",
          )}
          >
            Joke of the day
          </Text>
        </View>
        {seenToday ? (
          <View className={cn(
            "flex-row items-center gap-x-1 rounded-full",
            "bg-emerald-100 px-2.5 py-1",
          )}
          >
            <SymbolView
              name={{ ios: "checkmark.circle.fill", android: "check_circle" }}
              size={14}
              tintColor="#059669"
            />
            <Text className="font-nunito font-bold text-sm text-emerald-700">
              Seen today
            </Text>
          </View>
        ) : null}
      </View>
      <View className="gap-y-3">
        <Text className="font-nunito font-black text-2xl text-neutral-900">
          {setup}
        </Text>
        {seenToday && punchline !== undefined ? (
          <View className="self-start rounded-2xl bg-amber-400 px-3 pt-2 pb-1.75">
            <Text className="font-nunito font-black text-lg text-neutral-900">
              {punchline}
            </Text>
          </View>
        ) : null}
      </View>
      {seenToday ? (
        <View className="gap-y-3">
          <Text className="font-nunito font-medium text-neutral-600">
            {streak > 1
              ? `${streak} days in a row! Come back tomorrow to keep it going.`
              : "Nice! Come back tomorrow for a new one."}
          </Text>
          <Button
            onPress={() => openJoke(joke.id)}
            className="bg-white min-h-13 border-2 border-b-4 border-neutral-200"
          >
            <Text className={cn(
              "font-nunito font-black text-lg pt-0.5 text-neutral-900",
            )}
            >
              Tell it again
            </Text>
          </Button>
        </View>
      ) : (
        <Button
          onPress={() => openJoke(joke.id)}
          className="bg-violet-500 min-h-15 border-b-6 border-b-violet-800"
        >
          <Text className="font-nunito font-black text-xl pt-0.75">
            Find out
          </Text>
        </Button>
      )}
    </View>
  )
}

function SectionHeader({
  title,
  action,
}: {
  title: string
  action?: {
    label: string
    href: "/favorites"
  } | undefined
}) {
  return (
    <View className="flex-row items-center justify-between">
      <Text
        accessibilityRole="header"
        className="font-nunito font-black text-xl text-neutral-900"
      >
        {title}
      </Text>
      {action ? (
        <Link href={action.href} asChild>
          <Pressable hitSlop={8} className="active:opacity-60">
            <Text className="font-nunito font-bold text-base text-violet-500">
              {action.label}
            </Text>
          </Pressable>
        </Link>
      ) : null}
    </View>
  )
}

function FavoriteChip({ joke }: { joke: Joke }) {
  return (
    <Pressable
      role="button"
      aria-label={`Open joke: ${joke.lines[0]?.tell ?? ""}`}
      onPress={() => openJoke(joke.id)}
      className={cn(
        "w-52 justify-between gap-y-3 rounded-3xl border-2 border-neutral-200",
        "bg-white px-4 pt-4 pb-4 active:opacity-85",
      )}
    >
      <Text
        numberOfLines={3}
        className="font-nunito font-black text-lg text-neutral-900"
      >
        {joke.lines[0]?.tell}
      </Text>
      <SymbolView
        name={{ ios: "heart.fill", android: "favorite" }}
        size={18}
        tintColor="#F43F5E"
      />
    </Pressable>
  )
}

function FavoritesPreview() {
  const favoriteIds = useFavoriteIds()

  const jokes = useMemo(
    () => favoriteIds
      .map(findJoke)
      .filter((joke): joke is Joke => joke !== undefined),
    [favoriteIds],
  )

  return (
    <View className="gap-y-3">
      <View className="px-6">
        <SectionHeader
          title="Your favorites"
          action={jokes.length > 0
            ? { label: "See all", href: "/favorites" }
            : undefined}
        />
      </View>
      {jokes.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-x-3 px-6"
        >
          {jokes.slice(0, MAX_FAVORITES_PREVIEW).map(joke => (
            <FavoriteChip key={joke.id} joke={joke} />
          ))}
        </ScrollView>
      ) : (
        <View className={cn(
          "mx-6 flex-row items-center gap-x-3 rounded-3xl",
          "border-2 border-dashed border-neutral-300 px-4 py-4",
        )}
        >
          <SymbolView
            name={{ ios: "heart", android: "favorite_border" }}
            size={22}
            tintColor="#A3A3A3"
          />
          <Text className="shrink font-nunito font-medium text-neutral-600">
            Tap the heart on a joke to keep it here.
          </Text>
        </View>
      )}
    </View>
  )
}

export default function HomeScreen() {
  const today = useToday()
  const insets = useSafeAreaInsets()

  const joke = jokeOfTheDay(today.dayNumber)
  const streak = useStreak(today.dayNumber)

  return (
    <View className="flex-1 bg-[#FAF9F5]">
      <View
        className="px-0"
        style={{ paddingTop: insets.top + 12 }}
      >
        <View className="pb-3 px-6 flex-row items-center justify-between gap-x-4">
          <View className="shrink">
            <Text className={cn(
              "pr-2", // Help text not to be cut when `uppercase` is applied.
              "text-sm text-neutral-400 font-bold uppercase tracking-wide",
            )}
            >
              {today.day}
            </Text>
            <Text
              numberOfLines={1}
              accessibilityRole="header"
              className="mt-1 font-nunito font-black text-3xl text-neutral-900"
            >
              {today.weekday}
            </Text>
          </View>
          <View className="flex-row items-center gap-x-3">
            <StreakBadge count={streak.count} />
            <AvatarButton />
          </View>
        </View>
        <View className="h-px bg-neutral-200" />
      </View>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-y-8 pt-6 pb-10"
        contentInsetAdjustmentBehavior="automatic"
      >
        {joke ? (
          <View className="px-6">
            <JokeOfTheDay
              joke={joke}
              seenToday={streak.seenToday}
              streak={streak.count}
            />
          </View>
        ) : null}
        <FavoritesPreview />
        <Link href="/parents" asChild>
          <Pressable
            role="link"
            hitSlop={8}
            className="self-center flex-row items-center gap-x-1.5 active:opacity-60"
          >
            <SymbolView
              name={{ ios: "lock.fill", android: "lock" }}
              size={14}
              tintColor="#A3A3A3"
            />
            <Text className="font-nunito font-bold text-sm text-neutral-400">
              For parents
            </Text>
          </Pressable>
        </Link>
        {__DEV__ && (
          <Button
            className="mx-6 rounded-full"
            onPress={() => {
              resetOnboarding()
              resetAvatar()
              resetStreak()
              router.replace("/")
            }}
          >
            <Text>Reset onboarding</Text>
          </Button>
        )}
      </ScrollView>
    </View>
  )
}
