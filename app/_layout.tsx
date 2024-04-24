import ExpoStatusBar from "expo-status-bar/build/ExpoStatusBar";
import { Tabs } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BG_COLOR } from "../constants/constants";
import AppContextProvider from "../context/AppContextProvider";

const queryClient = new QueryClient();

const TabLayout = () => {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <AppContextProvider>
          <ExpoStatusBar style="auto" backgroundColor={BG_COLOR} />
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
                  <MaterialIcons
                    name={"playlist-play"}
                    size={30}
                    color={color}
                  />
                ),
              }}
            />
          </Tabs>
        </AppContextProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
};
export default TabLayout;
