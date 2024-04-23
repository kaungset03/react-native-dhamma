import ExpoStatusBar from "expo-status-bar/build/ExpoStatusBar";
import { Tabs } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { BG_COLOR } from "../constants/constants";
import FloatingPlayer from "../components/player/FloatingPlayer";

const TabLayout = () => {
  return (
    <SafeAreaProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "black",
          headerShown: false,
        }}
        initialRouteName="test"
      >
        <Tabs.Screen
          name="(stacks)"
          options={{
            title: "Explore",
            tabBarIcon: ({ color }) => (
              <MaterialIcons name={"search"} size={30} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="playlist"
          options={{
            title: "Playlist",
            tabBarIcon: ({ color }) => (
              <MaterialIcons name={"playlist-play"} size={30} color={color} />
            ),
          }}
        />
      </Tabs>
      <FloatingPlayer />
      <ExpoStatusBar backgroundColor={BG_COLOR} />
    </SafeAreaProvider>
  );
};
export default TabLayout;
