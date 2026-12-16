import type { Avatar, AvatarId } from "@/lib/avatars"

import { cn } from "cn"
import { Image } from "expo-image"
import { Pressable, StyleSheet, View } from "react-native"

import { Text } from "@/components/ui/text"

import { AVATARS } from "@/lib/avatars"

const COLUMN_WIDTH = {
  2: "48%",
  3: "31.5%",
} as const

const styles = StyleSheet.create({
  image: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 18,
  },
})

function AvatarCard({
  avatar,
  columns,
  selected,
  onSelect,
}: {
  avatar: Avatar
  columns: keyof typeof COLUMN_WIDTH
  selected: boolean
  onSelect: () => void
}) {
  const compact = columns === 3
  return (
    <Pressable
      role="radio"
      aria-checked={selected}
      aria-label={`${avatar.role} ${avatar.name}`}
      onPress={onSelect}
      style={{ width: COLUMN_WIDTH[columns] }}
      className={cn(
        "rounded-3xl border-4 bg-white p-1.5 active:opacity-85",
        selected ? "border-violet-500" : "border-transparent",
      )}
    >
      <Image
        source={avatar.source}
        contentFit="cover"
        style={styles.image}
      />
      <View className={cn("items-center", compact ? "py-1.5" : "py-2")}>
        <Text
          numberOfLines={1}
          className={cn(
            "font-nunito font-black text-neutral-900",
            compact ? "text-base" : "text-lg",
          )}
        >
          {avatar.name}
        </Text>
        <Text
          numberOfLines={1}
          className={cn(
            "font-medium text-neutral-500",
            compact ? "text-xs" : "text-sm",
          )}
        >
          {avatar.role}
        </Text>
      </View>
    </Pressable>
  )
}

function AvatarPicker({
  columns = 2,
  selected,
  onSelect,
}: {
  columns?: keyof typeof COLUMN_WIDTH
  selected: AvatarId | null | undefined
  onSelect: (id: AvatarId) => void
}) {
  return (
    <View
      role="radiogroup"
      className={cn(
        "flex-row flex-wrap justify-between",
        columns === 3 ? "gap-y-3" : "gap-y-4",
      )}
    >
      {AVATARS.map(avatar => (
        <AvatarCard
          key={avatar.id}
          avatar={avatar}
          columns={columns}
          selected={selected === avatar.id}
          onSelect={() => onSelect(avatar.id)}
        />
      ))}
    </View>
  )
}

export { AvatarPicker }
