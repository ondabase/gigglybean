import { Image } from "expo-image"
import { Redirect, router } from "expo-router"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet, useWindowDimensions, View } from "react-native"

import { Text } from "@/components/ui/text"
import { Button } from "@/components/ui/button"

import { hasAvatar } from "@/lib/avatars"
import { completeOnboarding, hasCompletedOnboarding } from "@/lib/onboarding"

import childrenLaughing1 from "@/assets/illustrations/children-laughing-1.webp"
import childrenLaughing2 from "@/assets/illustrations/children-laughing-2.webp"
import childrenLaughing3 from "@/assets/illustrations/children-laughing-3.webp"
import childrenLaughing4 from "@/assets/illustrations/children-laughing-4.webp"
import childrenLaughing5 from "@/assets/illustrations/children-laughing-5.webp"
import childrenLaughing6 from "@/assets/illustrations/children-laughing-6.webp"
import childrenLaughing7 from "@/assets/illustrations/children-laughing-7.webp"

const ILLUSTRATIONS = [
  childrenLaughing1,
  childrenLaughing2,
  childrenLaughing3,
  childrenLaughing4,
  childrenLaughing5,
  childrenLaughing6,
  childrenLaughing7,
] as const

const illustration =
  ILLUSTRATIONS[Math.floor(Math.random() * ILLUSTRATIONS.length)]
  ?? childrenLaughing1

const COLOR_BLUE = "#95D3FF"
const COLOR_LIME = "#DFFE91"
const COLOR_PINK = "#FFCEC7"
const COLOR_PURPLE = "#B697F8"

type Circle = {
  x: number
  y: number
  size: number
  color: string
}

const CIRCLES: readonly Circle[] = [
  {
    x: -0.05,
    y: 0.39,
    size: 0.42,
    color: COLOR_PURPLE,
  },
  {
    x: 1.03,
    y: 0.36,
    size: 0.33,
    color: COLOR_LIME,
  },
  {
    x: 0.0,
    y: 0.735,
    size: 0.29,
    color: COLOR_BLUE,
  },
  {
    x: 1.06,
    y: 0.725,
    size: 0.48,
    color: COLOR_PINK,
  },
]

const styles = StyleSheet.create({
  illustration: {
    width: "82%",
    aspectRatio: 1,
  },
  layer: { overflow: "hidden" },
  circle: { position: "absolute" },
})

function Circles({ circles }: { circles: readonly Circle[] }) {
  const { width, height } = useWindowDimensions()
  return (
    <View
      aria-hidden={true}
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, styles.layer]}
    >
      {circles.map(circle => {
        const dimension = circle.size * width
        return (
          <View
            key={`${circle.color}-${circle.x}-${circle.y}`}
            style={[
              styles.circle,
              {
                top: circle.y * height - dimension / 2,
                left: circle.x * width - dimension / 2,
                width: dimension,
                height: dimension,
                borderRadius: dimension / 2,
                backgroundColor: circle.color,
              },
            ]}
          />
        )
      })}
    </View>
  )
}

function Welcome() {
  const insets = useSafeAreaInsets()
  return (
    <View
      className="flex-1 overflow-hidden bg-[#FAF9F5]"
      style={{
        paddingTop: insets.top + 4,
        paddingBottom: insets.bottom + 24,
      }}
    >
      <Circles circles={CIRCLES} />
      <View className="flex-1 justify-center px-7">
        <View className="items-center justify-center">
          <Image
            source={illustration}
            contentFit="contain"
            style={styles.illustration}
          />
        </View>
        <View className="pt-8 items-center">
          <Text className="font-black text-2xl text-violet-500 font-nunito">
            gigglybean
          </Text>
        </View>
        <View className="pt-2 items-center">
          <Text className="text-neutral-500 font-medium">
            Silly jokes. Big smiles.
          </Text>
        </View>
      </View>
      <View className="px-7">
        <Button
          className="bg-violet-500 min-h-14 rounded-full"
          onPress={() => {
            if (!hasAvatar()) {
              router.push("/onboarding")
              return
            }
            completeOnboarding()
            router.replace("/home")
          }}
        >
          <Text className="text-lg tracking-tight font-semibold">
            Get started
          </Text>
        </Button>
      </View>
    </View>
  )
}

export default function Index() {
  if (hasCompletedOnboarding()) {
    return <Redirect href="/home" />
  }
  return <Welcome />
}
