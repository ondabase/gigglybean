import { NativeTabs } from "expo-router/native-tabs"

export default function TabsLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="home">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          md="home"
          sf={{
            default: "house",
            selected: "house.fill",
          }}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="jokes">
        <NativeTabs.Trigger.Label>Jokes</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          md="sentiment_very_satisfied"
          sf={{
            default: "face.smiling",
            selected: "face.smiling.inverse",
          }}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="favorites">
        <NativeTabs.Trigger.Label>Favorites</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          md="favorite"
          sf={{
            default: "heart",
            selected: "heart.fill",
          }}
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  )
}
