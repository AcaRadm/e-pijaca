import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="uvod"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="kupac"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}