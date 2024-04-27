import { Entypo } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

import { BG_COLOR, PRIMARY_COLOR } from "../../constants/constants";
import useAppContext from "../../context/AppContext";

type PlayerControlsProps = {
  togglePlayPause: () => void;
  isPlaying: boolean;
};

const PlayerControls = ({
  togglePlayPause,
  isPlaying,
}: PlayerControlsProps) => {
  const { selectedTrack, trackArr, setSelectedTrack } = useAppContext();

  const playNext = () => {
    const currentIndex = trackArr.findIndex((t) => t.id === selectedTrack?.id);
    const nextTrackIndex = (currentIndex + 1) % trackArr.length;
    setSelectedTrack(trackArr[nextTrackIndex]);
  };

  const playPrev = () => {
    const currentIndex = trackArr.findIndex((t) => t.id === selectedTrack?.id);
    const nextTrackIndex =
      (currentIndex - 1 + trackArr.length) % trackArr.length;
    setSelectedTrack(trackArr[nextTrackIndex]);
  };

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
