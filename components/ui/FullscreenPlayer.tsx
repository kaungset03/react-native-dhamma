import { Entypo } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import LineText from "./LineText";
import PlayerControls from "./PlayerControls";
import {
  BG_COLOR,
  PRIMARY_COLOR,
  THUMBNAIL_URL,
} from "../../constants/constants";
import { formatTime } from "../../helpers";
import { Track } from "../../types/types";

type FullscreenPlayerProps = {
  track: Track;
  toggle: () => void;
  currentPos: number;
  totalDur: number | undefined;
  togglePlayPause: () => void;
  isPlaying: boolean;
  playFormPos: (x: number) => void;
};

const FullscreenPlayer = ({
  track,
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
          {track.name}
        </LineText>
        <Entypo name="heart-outlined" size={25} color={PRIMARY_COLOR} />
      </View>
      <View style={styles.player}>
        <View style={styles.infoContainer}>
          <View style={styles.imgContainer}>
            <Image
              style={styles.img}
              resizeMode="cover"
              resizeMethod="resize"
              source={{ uri: `${THUMBNAIL_URL}/${track.album.id}` }}
            />
          </View>
          <View style={styles.speakerContainer}>
            <Text style={styles.title}>{track.name}</Text>
            <Text style={[styles.title, styles.speaker]}>
              {track.speaker.name}
            </Text>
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
  imgContainer: {
    width: "75%",
    maxWidth: 300,
    aspectRatio: 1 / 1,
    borderRadius: 10,
  },
  img: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
  },
  speakerContainer: {
    alignItems: "center",
    gap: 8,
    width: "100%",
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
