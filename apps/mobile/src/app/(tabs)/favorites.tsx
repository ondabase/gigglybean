import { View } from "react-native"

import { Text } from "@/components/ui/text"

export default function FavoritesScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-[#FAF9F5]">
      <Text className="font-black text-2xl text-violet-500 font-nunito">
        Favorites
      </Text>
    </View>
  )
}
