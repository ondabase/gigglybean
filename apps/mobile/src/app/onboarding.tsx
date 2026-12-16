import type { AvatarId } from "@/lib/avatars"

import { cn } from "cn"
import { router } from "expo-router"
import { useState } from "react"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import { Text } from "@/components/ui/text"
import { Button } from "@/components/ui/button"
import { AvatarPicker } from "@/components/avatar-picker"

import { setAvatar } from "@/lib/avatars"
import { completeOnboarding } from "@/lib/onboarding"

export default function Onboarding() {
  const insets = useSafeAreaInsets()
  const [selected, setSelected] = useState<AvatarId | null>(null)
  return (
    <View className="flex-1 bg-[#FAF9F5]">
      <ScrollView
        contentContainerClassName="px-5 pb-6"
        contentContainerStyle={{ paddingTop: insets.top + 24 }}
      >
        <View className="items-center px-2 pb-6">
          <Text className={cn(
            "font-nunito font-black text-3xl",
            "text-violet-500 text-center tracking-tight",
          )}
          >
            Pick your giggle buddy
          </Text>
          <Text className="pt-2.5 font-medium text-neutral-500 text-center">
            They'll tell you jokes
            {"\n"}
            and giggle along with you!
          </Text>
        </View>
        <AvatarPicker
          selected={selected}
          onSelect={setSelected}
        />
      </ScrollView>
      <View
        className="px-6 pt-3"
        style={{ paddingBottom: insets.bottom + 24 }}
      >
        <Button
          disabled={selected === null}
          className={cn(
            "bg-violet-500 min-h-14 rounded-full",
            selected === null && "opacity-40",
          )}
          onPress={() => {
            if (selected === null) {
              return
            }
            setAvatar(selected)
            completeOnboarding()
            router.replace("/home")
          }}
        >
          <Text className="text-lg tracking-tight font-semibold">
            I am ready!
          </Text>
        </Button>
      </View>
    </View>
  )
}
