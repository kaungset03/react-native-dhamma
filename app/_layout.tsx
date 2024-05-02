import { MaterialIcons } from "@expo/vector-icons";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Tabs } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import ExpoStatusBar from "expo-status-bar/build/ExpoStatusBar";
import { useCallback, useEffect, useState } from "react";
import { View } from "react-native";

import Player from "../components/Player";
import { BG_COLOR, PRIMARY_COLOR } from "../constants/constants";
import AppContextProvider from "../context/AppContextProvider";

const queryClient = new QueryClient();
SplashScreen.preventAutoHideAsync();
const TabLayout = () => {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));
      } catch (e) {
        console.warn(e);
      } finally {
        // Tell the application to render
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      await SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <AppContextProvider>
        <ExpoStatusBar style="auto" backgroundColor={BG_COLOR} />
        <View onLayout={onLayoutRootView} style={{ flex: 1 }}>
          <Tabs
            screenOptions={{
              tabBarActiveTintColor: PRIMARY_COLOR,
              headerShown: false,
            }}
          >
            <Tabs.Screen
              name="(stacks)"
              options={{
                title: "Explore",
                tabBarIcon: ({ color }) => (
                  <MaterialIcons name="search" size={30} color={color} />
                ),
              }}
            />
            <Tabs.Screen
              name="playlist"
              options={{
                title: "Playlist",
                tabBarIcon: ({ color }) => (
                  <MaterialIcons name="playlist-play" size={30} color={color} />
                ),
              }}
            />
            <Tabs.Screen
              name="information"
              options={{
                title: "Info",
                tabBarIcon: ({ color }) => (
                  <MaterialIcons name="info" size={30} color={color} />
                ),
              }}
            />
          </Tabs>
          <Player />
        </View>
      </AppContextProvider>
    </QueryClientProvider>
  );
};
export default TabLayout;
