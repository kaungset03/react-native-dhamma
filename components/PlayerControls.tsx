import { Pressable, StyleSheet, Text, View } from "react-native";
import { Entypo } from "@expo/vector-icons";
import { PRIMARY_COLOR, SECONDARY_COLOR } from "../constants/constants";
import { formatTime } from "../helpers";

type PlayerControlsProps = {
  currentPos: number;
  totalDur: number | undefined;
  togglePlayPause: () => void;
  isPlaying: boolean;
};

const PlayerControls = ({
  currentPos,
  totalDur,
  togglePlayPause,
  isPlaying,
}: PlayerControlsProps) => {
  return (
    <View style={styles.controlContainer}>
      <View style={[styles.rowFlex, styles.timelineContainer]}>
        <Text>{formatTime(currentPos)}</Text>
        <Text>{formatTime(totalDur)}</Text>
      </View>
      <View style={styles.slider} />
      <View style={[styles.rowFlex, styles.btnContainer]}>
        <Pressable style={styles.btn}>
          <Entypo
            name="controller-jump-to-start"
            size={30}
            color={PRIMARY_COLOR}
          />
        </Pressable>
        <Pressable onPress={togglePlayPause} style={styles.btn}>
          <Entypo
            name={isPlaying ? "controller-paus" : "controller-play"}
            size={30}
            color={PRIMARY_COLOR}
          />
        </Pressable>
        <Pressable style={styles.btn}>
          <Entypo name="controller-next" size={30} color={PRIMARY_COLOR} />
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
  slider: {
    width: "100%",
    height: 3,
    backgroundColor: SECONDARY_COLOR,
  },
  controlContainer: {
    gap: 15,
  },
  timelineContainer: {
    justifyContent: "space-between",
  },
  btnContainer: {
    marginTop: 25,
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
