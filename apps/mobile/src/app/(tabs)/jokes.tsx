import type { ScrollViewInstance } from "react-native"

import Animated, { FadeInDown } from "react-native-reanimated"

import { cn } from "cn"
import { Image } from "expo-image"
import { useIsFocused } from "expo-router"
import { useRef, useState } from "react"
import { ScrollView, StyleSheet, View } from "react-native"

import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context"

import { Text } from "@/components/ui/text"
import { Button } from "@/components/ui/button"
import { TapHint } from "@/components/tap-hint"

import { useAvatar } from "@/lib/avatars"

const entering = FadeInDown.duration(280)

const AVATAR_SIZE = 42
const AVATAR_ZOOM = 1.3
const AVATAR_BORDER = 2

const AVATAR_INNER = AVATAR_SIZE - AVATAR_BORDER * 2

const styles = StyleSheet.create({
  safeAreaView: {
    backgroundColor: "#FFFFFF",
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: AVATAR_BORDER,
    borderColor: "#FFFFFF",
    backgroundColor: "#FFFFFF",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.12)",
  },
  avatarClip: {
    flex: 1,
    borderRadius: AVATAR_INNER / 2,
    overflow: "hidden",
  },
  avatarImage: {
    position: "absolute",
    top: 0,
    left: AVATAR_INNER * (1 - AVATAR_ZOOM) / 2,
    width: AVATAR_INNER * AVATAR_ZOOM,
    height: AVATAR_INNER * AVATAR_ZOOM,
  },
})

function TellAvatar() {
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
      style={styles.avatar}
      aria-label={`${avatar.role} ${avatar.name}`}
    >
      <View style={styles.avatarClip}>
        <Image
          source={avatar.source}
          contentFit="cover"
          style={styles.avatarImage}
        />
      </View>
    </View>
  )
}

type JokeLine = {
  tell: string
  reply?: string
}

type Joke = {
  lines: Array<JokeLine>
}

const JOKES: Array<Joke> = [
  {
    lines: [
      {
        tell: "Knock, knock!",
        reply: "Who's there?",
      },
      {
        tell: "Boo.",
        reply: "Boo who?",
      },
      {
        tell: "Don't cry, it's only a joke!",
      },
    ],
  },
]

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

function JokeChat({ joke }: { joke: Joke }) {
  const [step, setStep] = useState(0)

  // Tabs stay mounted; only run the tap hint while this tab is on screen.
  const isFocused = useIsFocused()

  const reply = joke.lines[step]?.reply
  const lastStep = joke.lines.length - 1
  const finished = step >= lastStep

  const scrollRef = useRef<ScrollViewInstance>(null)

  const nextButton = (
    <Button
      onPress={() => setStep(current => current + 1)}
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
              onPress={() => setStep(0)}
              className="bg-neutral-300 min-h-15 border-b-6 border-b-neutral-400"
            >
              <Text className="font-nunito font-black text-xl pt-0.75 text-black">
                Reset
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

export default function JokesScreen() {
  const joke = JOKES[0]
  const insets = useSafeAreaInsets()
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
            Jokes
          </Text>
        </View>
        <View className="h-px bg-neutral-200" />
      </View>
      {joke ? <JokeChat joke={joke} /> : null}
    </View>
  )
}
