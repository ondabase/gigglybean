import type { Joke, JokeType } from "@/lib/jokes"
import type { ScrollViewInstance } from "react-native"

import Animated, { FadeIn, FadeInDown } from "react-native-reanimated"

import { cn } from "cn"
import { Image } from "expo-image"
import { SymbolView } from "expo-symbols"
import { useEffect, useRef, useState } from "react"
import { Pressable, ScrollView, StyleSheet, View } from "react-native"
import { router, useIsFocused, useLocalSearchParams } from "expo-router"

import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context"

import { Text } from "@/components/ui/text"
import { Button } from "@/components/ui/button"
import { TapHint } from "@/components/tap-hint"

import { JOKES } from "@/lib/jokes"
import { useAvatar } from "@/lib/avatars"
import { recordJokeFinished } from "@/lib/streak"
import { toggleFavorite, useIsFavorite } from "@/lib/favorites"

const entering = FadeInDown.duration(280)

function cropStyle(size: number) {
  const inner = size * 1.3
  return {
    top: 0,
    left: (size - inner) / 2,
    width: inner,
    height: inner,
  }
}

const styles = StyleSheet.create({
  safeAreaView: {
    backgroundColor: "#FFFFFF",
  },
  avatarSm: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.12)",
  },
  avatarLg: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 3,
    boxShadow: "0 6px 20px rgba(0, 0, 0, 0.10)",
  },
  avatarFrame: {
    overflow: "hidden",
    borderColor: "#FFFFFF",
    backgroundColor: "#FFFFFF",
  },
  avatarImage: {
    position: "absolute",
  },
  avatarImageSm: cropStyle(42),
  avatarImageLg: cropStyle(84),
})

function TellAvatar({ size = "sm" }: { size?: "sm" | "lg" }) {
  const avatar = useAvatar()

  if (!avatar) {
    return (
      <View className="size-10 rounded-full bg-yellow-400 items-center justify-center">
        <Text className="font-semibold text-lg text-yellow-800">A</Text>
      </View>
    )
  }

  return (
    <View
      style={[styles.avatarFrame, size === "sm" ? styles.avatarSm : styles.avatarLg]}
      aria-label={`${avatar.role} ${avatar.name}`}
    >
      <Image
        source={avatar.source}
        contentFit="cover"
        style={[
          styles.avatarImage,
          size === "sm"
            ? styles.avatarImageSm
            : styles.avatarImageLg,
        ]}
      />
    </View>
  )
}

function Intro({ jokeType }: { jokeType: JokeType }) {
  return (
    <Animated.View
      entering={FadeIn}
      className="flex-1 items-center justify-center gap-y-4 mb-5"
    >
      <TellAvatar size="lg" />
      <Text className="text-center text-neutral-600 font-nunito font-medium">
        Hey there, I have a joke for you.
        {"\n"}
        {jokeType === "one-tap"
          ? "Think you know the answer?\nTap to find out!"
          : "Tap the button to answer!"
        }
      </Text>
    </Animated.View>
  )
}

function TellBubble({
  text,
  isPunchline,
}: {
  text: string
  isPunchline?: boolean
}) {
  return (
    <Animated.View
      entering={entering}
      className="flex-row items-end gap-x-3.5 pr-10"
    >
      <TellAvatar />
      <View className={cn(
        "shrink px-4.5 pt-4 pb-3.75 rounded-3xl rounded-bl-md border-2 ",
        isPunchline
          ? "border-b-6 border-neutral-900 bg-amber-400"
          : "border-neutral-200 bg-white",
      )}
      >
        <Text className="font-nunito font-black text-xl">
          {text}
        </Text>
      </View>
    </Animated.View>
  )
}

function ReplyBubble({ text }: { text: string }) {
  return (
    <Animated.View
      entering={entering}
      className="items-end pl-16"
    >
      <View className={cn(
        "shrink px-4.5 pt-4 pb-3.75 rounded-3xl rounded-br-md",
        "border-2 border-violet-500 bg-violet-500",
      )}
      >
        <Text className="font-nunito font-black text-xl text-white">
          {text}
        </Text>
      </View>
    </Animated.View>
  )
}

function JokeChat({
  joke,
  nextJoke,
}: {
  joke: Joke
  nextJoke: () => void
}) {
  const [step, setStep] = useState(0)

  // Tabs stay mounted; only run the tap hint while this tab is on screen.
  const isFocused = useIsFocused()

  const reply = joke.lines[step]?.reply
  const lastStep = joke.lines.length - 1
  const finished = step >= lastStep

  const scrollRef = useRef<ScrollViewInstance>(null)

  const nextButton = (
    <Button
      onPress={() => {
        const next = step + 1
        setStep(next)
        if (next >= lastStep) {
          recordJokeFinished(joke.id)
        }
      }}
      className="bg-violet-500 min-h-15 border-b-6 border-b-violet-800"
    >
      <Text className="font-nunito font-black text-xl pt-0.75">
        {reply}
      </Text>
    </Button>
  )

  return (
    <View className="flex-1">
      <ScrollView
        ref={scrollRef}
        className="flex-1"
        contentContainerClassName="grow justify-end px-6 pt-5 pb-4"
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        onContentSizeChange={() => {
          if (scrollRef.current) {
            scrollRef.current?.scrollToEnd({ animated: true })
          }
        }}
      >
        {step === 0 ? <Intro jokeType={joke.type} /> : null}
        <View className="gap-y-4">
          {joke.lines.slice(0, step + 1).map((line, index) => (
            <View
              key={line.tell}
              className="gap-y-4"
            >
              <TellBubble
                text={line.tell}
                isPunchline={index === lastStep}
              />
              {index < step && line.reply !== undefined
                ? <ReplyBubble text={line.reply} />
                : null
              }
            </View>
          ))}
        </View>
      </ScrollView>
      <SafeAreaView
        edges={["bottom"]}
        style={styles.safeAreaView}
      >
        <View className="px-6 pt-5 pb-5 bg-white border-t border-t-neutral-200">
          {finished ? (
            <Button
              onPress={() => {
                nextJoke()
                setStep(0)
              }}
              className="bg-amber-400 min-h-15 border-b-6 border-b-amber-700"
            >
              <Text className="font-nunito font-black text-xl pt-0.75 text-black">
                Next Joke
              </Text>
            </Button>
          ) : (
            <TapHint
              key={step}
              active={isFocused}
            >
              {nextButton}
            </TapHint>
          )}
        </View>
      </SafeAreaView>
    </View>
  )
}

function FavoriteButton({ jokeId }: { jokeId: string }) {
  const favorite = useIsFavorite(jokeId)
  return (
    <Pressable
      onPress={() => toggleFavorite(jokeId)}
      role="button"
      aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
      aria-selected={favorite}
      hitSlop={8}
      className="size-8 items-center justify-center active:opacity-60"
    >
      <SymbolView
        name={{
          ios: favorite ? "heart.fill" : "heart",
          android: "favorite",
        }}
        size={24}
        tintColor={favorite ? "#F43F5E" : "#A3A3A3"}
      />
    </Pressable>
  )
}

export default function JokesScreen() {
  const insets = useSafeAreaInsets()

  const [index, setIndex] = useState(0)
  const [openCount, setOpenCount] = useState(0)

  const { jokeId } = useLocalSearchParams<{ jokeId?: string }>()
  const [handledJokeId, setHandledJokeId] = useState<string | undefined>()

  if (jokeId !== handledJokeId) {
    setHandledJokeId(jokeId)

    const target = jokeId === undefined
      ? -1
      : JOKES.findIndex(item => item.id === jokeId)

    if (target !== -1) {
      setIndex(target)
      setOpenCount(count => count + 1)
    }
  }

  useEffect(() => {
    if (jokeId !== undefined) {
      router.setParams({ jokeId: undefined })
    }
  }, [jokeId])

  const joke = JOKES[index % JOKES.length]

  function nextJoke() {
    setIndex(current => (current + 1) % JOKES.length)
  }

  return (
    <View className="flex-1 bg-[#FAF9F5]">
      <View
        className="px-0"
        style={{ paddingTop: insets.top + 8 }}
      >
        <View className="pb-4 flex-row items-center justify-center">
          <View className="items-center">
            <Text
              accessibilityRole="header"
              className="font-nunito font-black text-2xl text-neutral-900"
            >
              Jokes
            </Text>
          </View>
          <View className="absolute inset-y-0 right-4 justify-center pb-4">
            {joke ? <FavoriteButton jokeId={joke.id} /> : null}
          </View>
        </View>
        <View className="h-px bg-neutral-200" />
      </View>
      {joke ? (
        <JokeChat
          key={`${joke.id}-${openCount}`}
          joke={joke}
          nextJoke={nextJoke}
        />
      ) : null}
    </View>
  )
}
