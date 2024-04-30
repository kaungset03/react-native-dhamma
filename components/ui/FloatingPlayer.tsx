import { Entypo } from "@expo/vector-icons";
import { ActivityIndicator, Pressable, StyleSheet } from "react-native";
import Animated, { FadeInDown, FadeOutDown } from "react-native-reanimated";

import LineText from "./LineText";
import { PRIMARY_COLOR } from "../../constants/constants";

type FloatingPlayerProps = {
  name: string;
  speaker: string;
  toggle: () => void;
  isPlaying: boolean;
  togglePlayPause: () => void;
  isLoaded: boolean | undefined;
};

const FloatingPlayer = ({
  name,
  speaker,
  toggle,
  isPlaying,
  togglePlayPause,
  isLoaded,
}: FloatingPlayerProps) => {
  return (
    <Animated.View
      style={styles.floating}
      entering={FadeInDown}
      exiting={FadeOutDown}
    >
      <Pressable style={styles.trackInfo} onPress={toggle}>
        <LineText style={styles.title} numOfLine={1}>
          {name.trim()}
        </LineText>
        <LineText numOfLine={1} style={styles.speaker}>
          {speaker.trim()}
        </LineText>
      </Pressable>
      {isLoaded ? (
        <Pressable onPress={togglePlayPause}>
          <Entypo
            name={isPlaying ? "controller-paus" : "controller-play"}
            size={30}
            color={PRIMARY_COLOR}
          />
        </Pressable>
      ) : (
        <ActivityIndicator size={30} color={PRIMARY_COLOR} />
      )}
    </Animated.View>
  );
};
export default FloatingPlayer;
const styles = StyleSheet.create({
  floating: {
    position: "absolute",
    backgroundColor: "white",
    bottom: 55,
    left: 5,
    right: 5,
    borderRadius: 8,
    elevation: 3,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 65,
    paddingHorizontal: 15,
  },
  trackInfo: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  speaker: {
    fontWeight: "400",
  },
});
