import { Stack } from "expo-router";

const StackLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        presentation: "card",
        animation: "slide_from_bottom",
        animationDuration: 300,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="player" />
      <Stack.Screen name="albums/[id]" />
      <Stack.Screen name="search" />
      <Stack.Screen name="information" options={{ headerShown: true }} />
    </Stack>
  );
};
export default StackLayout;
