import Slider from "@react-native-community/slider";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { PRIMARY_COLOR, SECONDARY_COLOR } from "../constants/constants";
import { formatTime } from "../constants/helpers";

type PlayerControlsProps = {
  currentPos: number;
  totalDur: number | undefined;
  togglePlayPause: () => void;
  isPlaying: boolean;
  isMuted: boolean;
  toggleMute: () => void;
  playFormPos: (x: number) => void;
};

const PlayerControls = ({
  currentPos,
  totalDur,
  togglePlayPause,
  isPlaying,
  isMuted,
  toggleMute,
  playFormPos
}: PlayerControlsProps) => {
  return (
    <View style={styles.controlContainer}>
      <View style={[styles.rowFlex, styles.timelineContainer]}>
        <View style={[styles.rowFlex, styles.controlContainer]}>
          <Text>{formatTime(currentPos)} /</Text>
          <Text>{formatTime(totalDur)}</Text>
        </View>
        <Pressable onPress={toggleMute}>
          <Ionicons name={isMuted ? "volume-mute" : "volume-high"} size={20} />
        </Pressable>
      </View>
      <Slider
        style={{ width: "100%" }}
        minimumValue={0}
        maximumValue={totalDur}
        value={currentPos}
        onSlidingComplete={playFormPos}
        minimumTrackTintColor={PRIMARY_COLOR}
        maximumTrackTintColor={"gray"}
        thumbTintColor={PRIMARY_COLOR}
      />
      <View style={[styles.rowFlex, styles.btnContainer]}>
        <Pressable style={styles.btn}>
          <Ionicons name="play-skip-back" size={30} color={PRIMARY_COLOR} />
        </Pressable>
        <Pressable onPress={togglePlayPause} style={styles.btn}>
          <Ionicons
            name={isPlaying ? "pause" : "play"}
            size={30}
            color={PRIMARY_COLOR}
          />
        </Pressable>
        <Pressable style={styles.btn}>
          <Ionicons name="play-skip-forward" size={30} color={PRIMARY_COLOR} />
        </Pressable>
      </View>
    </View>
  );
};
export default PlayerControls;
const styles = StyleSheet.create({
  rowFlex: {
    flexDirection: "row",
    alignItems: "center",
  },
  controlContainer: {
    gap: 5,
  },
  timelineContainer: {
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },
  btnContainer: {
    marginTop: 35,
    justifyContent: "space-around",
  },
  btn: {
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    alignSelf: "flex-start",
    padding: 12,
    borderRadius: 50,
  },
});
