import { Tabs } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "black",
        headerShown: false,
      }}
      initialRouteName="(stacks)"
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
  );
};
export default TabLayout;
