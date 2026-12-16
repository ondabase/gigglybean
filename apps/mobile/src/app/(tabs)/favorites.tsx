import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import { Text } from "@/components/ui/text"

export default function FavoritesScreen() {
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
            Favorites
          </Text>
        </View>
        <View className="h-px bg-neutral-200" />
      </View>
    </View>
  )
}
