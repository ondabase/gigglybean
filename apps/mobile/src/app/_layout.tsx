import "@/styles/global.css"

import { Stack } from "expo-router"

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="onboarding" />
      <Stack.Screen
        name="(tabs)"
        options={{ animation: "fade" }}
      />
      <Stack.Screen
        name="avatar"
        options={{
          presentation: "formSheet",
          sheetGrabberVisible: true,
          sheetAllowedDetents: "fitToContents",
          sheetCornerRadius: 32,
          contentStyle: { backgroundColor: "#FAF9F5" },
        }}
      />
      <Stack.Screen
        name="parents"
        options={{
          presentation: "modal",
          contentStyle: { backgroundColor: "#FAF9F5" },
        }}
      />
    </Stack>
  )
}
