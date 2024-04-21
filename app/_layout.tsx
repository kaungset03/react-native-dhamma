import { Stack } from "expo-router";

const AppLayout = () => {
  return (
    <Stack
      screenOptions={{ headerShown: false, animation: "slide_from_bottom" }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="information" options={{ headerShown: true, headerTitle: "Information" }} />
      <Stack.Screen name="player" />
    </Stack>
  );
};
export default AppLayout;
