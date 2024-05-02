import { Stack } from "expo-router";

const StackLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        presentation: "card",
        animation: "ios",
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="albums/[id]" />
      <Stack.Screen name="search" />
    </Stack>
  );
};
export default StackLayout;
