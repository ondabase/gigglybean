import type { SymbolViewProps } from "expo-symbols"

import * as WebBrowser from "expo-web-browser"

import { cn } from "cn"
import { router } from "expo-router"
import { useState } from "react"
import { SymbolView } from "expo-symbols"
import { Pressable, ScrollView, View } from "react-native"

import { Text } from "@/components/ui/text"
import { ParentalGate } from "@/components/parental-gate"

import { PRIVACY_POLICY_URL } from "@/lib/links"

function ParentLink({
  label,
  icon,
  onPress,
}: {
  label: string
  icon: SymbolViewProps["name"]
  onPress: () => void
}) {
  return (
    <Pressable
      role="link"
      onPress={onPress}
      className={cn(
        "min-h-15 flex-row items-center gap-x-3 rounded-2xl border-2",
        "border-neutral-200 bg-white px-4 active:opacity-70",
      )}
    >
      <SymbolView name={icon} size={20} tintColor="#8B5CF6" />
      <Text className="flex-1 font-nunito font-bold text-lg text-neutral-900">
        {label}
      </Text>
      <SymbolView
        name={{ ios: "arrow.up.right", android: "open_in_new" }}
        size={16}
        tintColor="#A3A3A3"
      />
    </Pressable>
  )
}

function ParentsArea() {
  return (
    <View className="gap-y-5">
      <View className="items-center gap-y-1 px-2">
        <Text className="font-nunito font-black text-2xl text-violet-500 text-center">
          For parents
        </Text>
        <Text className="font-medium text-neutral-500 text-center">
          GigglyBean collects no personal data. Everything stays on this device.
        </Text>
      </View>
      <ParentLink
        label="Privacy Policy"
        icon={{ ios: "hand.raised.fill", android: "privacy_tip" }}
        onPress={() => {
          void WebBrowser.openBrowserAsync(PRIVACY_POLICY_URL)
        }}
      />
    </View>
  )
}

export default function ParentsScreen() {
  const [unlocked, setUnlocked] = useState(false)
  return (
    <ScrollView
      className="flex-1 bg-[#FAF9F5]"
      contentContainerClassName="px-6 pt-8 pb-10 gap-y-6"
      keyboardShouldPersistTaps="handled"
    >
      {unlocked
        ? <ParentsArea />
        : <ParentGateWithClose onPass={() => setUnlocked(true)} />}
    </ScrollView>
  )
}

function ParentGateWithClose({ onPass }: { onPass: () => void }) {
  return (
    <View className="gap-y-6">
      <ParentalGate onPass={onPass} />
      <Pressable
        role="button"
        onPress={() => router.back()}
        hitSlop={8}
        className="self-center active:opacity-60"
      >
        <Text className="font-nunito font-bold text-base text-neutral-500">
          Go back
        </Text>
      </Pressable>
    </View>
  )
}
