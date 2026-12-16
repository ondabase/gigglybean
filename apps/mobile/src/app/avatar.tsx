import { View } from "react-native"
import { router } from "expo-router"

import { Text } from "@/components/ui/text"
import { AvatarPicker } from "@/components/avatar-picker"

import { setAvatar, useAvatar } from "@/lib/avatars"

export default function AvatarSheet() {
  const avatar = useAvatar()
  return (
    <View className="px-5 pt-8 pb-4">
      <View className="items-center px-2 pb-5">
        <Text className="font-nunito font-black text-2xl text-violet-500 text-center">
          Change your giggle buddy
        </Text>
        <Text className="pt-1 font-medium text-neutral-500 text-center">
          Who should tell your jokes today?
        </Text>
      </View>
      <AvatarPicker
        columns={3}
        selected={avatar?.id}
        onSelect={id => {
          setAvatar(id)
          router.back()
        }}
      />
    </View>
  )
}
