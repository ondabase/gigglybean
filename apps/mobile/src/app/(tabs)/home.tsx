import { cn } from "cn"
import { Image } from "expo-image"
import { Link, router } from "expo-router"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { Pressable, StyleSheet, View } from "react-native"

import { Text } from "@/components/ui/text"
import { Button } from "@/components/ui/button"

import { useToday } from "@/hooks/use-today"
import { resetOnboarding } from "@/lib/onboarding"
import { resetAvatar, useAvatar } from "@/lib/avatars"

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

export default function HomeScreen() {
  const today = useToday()
  const insets = useSafeAreaInsets()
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
          <AvatarButton />
        </View>
        <View className="h-px bg-neutral-200" />
      </View>
      <View className="flex-1 items-center justify-center gap-6">
        {__DEV__ && (
          <Button
            className="rounded-full"
            onPress={() => {
              resetOnboarding()
              resetAvatar()
              router.replace("/")
            }}
          >
            <Text>Reset onboarding</Text>
          </Button>
        )}
      </View>
    </View>
  )
}
