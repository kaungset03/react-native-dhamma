import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "black",
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name={"home"} size={25} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Explore",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name={"search"} size={25} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="playlist"
        options={{
          title: "Playlist",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name={"playlist-play"} size={25} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};
export default TabLayout;
const styles = StyleSheet.create({});
