import { Stack } from "expo-router";
import ExpoStatusBar from "expo-status-bar/build/ExpoStatusBar";
import { BG_COLOR } from "../constants/constants";

const AppLayout = () => {
  return (
    <>
      <ExpoStatusBar backgroundColor={BG_COLOR} />

      <Stack
        screenOptions={{ headerShown: false, animation: "slide_from_bottom" }}
      >
        <Stack.Screen name="player" />
        <Stack.Screen name="audiolist" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="information"
          options={{ headerShown: true, headerTitle: "Information" }}
        />
      </Stack>
    </>
  );
};
export default AppLayout;
