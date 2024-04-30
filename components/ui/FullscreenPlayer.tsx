import { Entypo } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { Pressable, StyleSheet, Text, View } from "react-native";

import LineText from "./LineText";
import PlayerControls from "./PlayerControls";
import { BG_COLOR, PRIMARY_COLOR } from "../../constants/constants";
import { formatTime } from "../../helpers";

type FullscreenPlayerProps = {
  name: string;
  speaker: string;
  toggle: () => void;
  currentPos: number;
  totalDur: number | undefined;
  togglePlayPause: () => void;
  isPlaying: boolean;
  playFormPos: (x: number) => void;
};

const FullscreenPlayer = ({
  name,
  speaker,
  toggle,
  currentPos,
  totalDur,
  togglePlayPause,
  playFormPos,
  isPlaying,
}: FullscreenPlayerProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.rowFlex}>
        <Pressable onPress={toggle}>
          <Entypo name="chevron-down" size={25} color={PRIMARY_COLOR} />
        </Pressable>
        <LineText style={styles.title} numOfLine={1}>
          {name}
        </LineText>
        <Entypo name="heart-outlined" size={25} color={PRIMARY_COLOR} />
      </View>
      <View style={styles.player}>
        <View style={styles.infoContainer}>
          <View style={styles.img} />
          <View style={styles.speakerContainer}>
            <Text style={styles.title}>{name}</Text>
            <Text style={[styles.title, styles.speaker]}>{speaker}</Text>
          </View>
        </View>
        <View>
          <View style={styles.rowFlex}>
            <Text>{formatTime(currentPos)}</Text>
            <Text>{formatTime(totalDur)}</Text>
          </View>
          <Slider
            minimumValue={0}
            maximumValue={totalDur}
            value={currentPos}
            onSlidingComplete={playFormPos}
            minimumTrackTintColor={PRIMARY_COLOR}
            maximumTrackTintColor="gray"
            thumbTintColor={PRIMARY_COLOR}
          />
          <PlayerControls
            togglePlayPause={togglePlayPause}
            isPlaying={isPlaying}
          />
        </View>
      </View>
    </View>
  );
};
export default FullscreenPlayer;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
    justifyContent: "space-between",
  },
  rowFlex: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 8,
  },
  infoContainer: {
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
  },
  img: {
    width: "75%",
    maxWidth: 300,
    aspectRatio: 1 / 1,
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 10,
  },
  speakerContainer: {
    alignItems: "center",
    gap: 8,
    width: "95%",
  },
  speaker: {
    fontSize: 14,
    fontWeight: "400",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    width: "75%",
    textAlign: "center",
  },
  player: {
    flex: 1,
    justifyContent: "space-around",
  },
});
