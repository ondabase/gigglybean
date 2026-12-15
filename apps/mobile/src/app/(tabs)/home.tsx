import { View } from "react-native"
import { router } from "expo-router"

import { Text } from "@/components/ui/text"
import { Button } from "@/components/ui/button"

import { resetOnboarding } from "@/lib/onboarding"

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center gap-6 bg-[#FAF9F5]">
      <Text className="font-black text-2xl text-violet-500 font-nunito">
        Home
      </Text>
      {__DEV__ && (
        <Button
          className="rounded-full"
          onPress={() => {
            resetOnboarding()
            router.replace("/")
          }}
        >
          <Text>Reset onboarding</Text>
        </Button>
      )}
    </View>
  )
}
