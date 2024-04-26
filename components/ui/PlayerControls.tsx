import { Pressable, StyleSheet, View } from "react-native";
import { Entypo } from "@expo/vector-icons";
import { BG_COLOR, PRIMARY_COLOR } from "../../constants/constants";

type PlayerControlsProps = {
  togglePlayPause: () => void;
  isPlaying: boolean;
  playNext: () => void;
  playPrev: () => void;
};

const PlayerControls = ({
  togglePlayPause,
  isPlaying,
  playNext,
  playPrev
}: PlayerControlsProps) => {
  return (
    <View style={[styles.rowFlex, styles.btnContainer]}>
      <Pressable style={styles.btn}>
        <Entypo
          onPress={playPrev}
          name="controller-jump-to-start"
          size={30}
          color={PRIMARY_COLOR}
        />
      </Pressable>
      <Pressable
        style={({ pressed }) => [
          styles.btn,
          styles.playPause,
          { elevation: pressed ? 0 : 3 },
        ]}
        onPress={togglePlayPause}
      >
        <Entypo
          name={isPlaying ? "controller-paus" : "controller-play"}
          size={30}
          color={BG_COLOR}
        />
      </Pressable>
      <Pressable style={styles.btn} onPress={playNext}>
        <Entypo name="controller-next" size={30} color={PRIMARY_COLOR} />
      </Pressable>
    </View>
  );
};
export default PlayerControls;
const styles = StyleSheet.create({
  rowFlex: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 8,
  },
  btnContainer: {
    marginTop: 35,
    justifyContent: "space-around",
  },
  btn: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: PRIMARY_COLOR,
    padding: 8,
    borderRadius: 50,
    elevation: 3,
    backgroundColor: "white",
  },
  playPause: {
    borderColor: "transparent",
    backgroundColor: PRIMARY_COLOR,
    padding: 14,
  },
});
