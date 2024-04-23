import { Stack } from "expo-router";

const StackLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        presentation: "card",
        animation: "slide_from_bottom",
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="audiolist" />
      <Stack.Screen name="player" />
      <Stack.Screen name="information" options={{ headerShown: true }} />
    </Stack>
  );
};
export default StackLayout;
