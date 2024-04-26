import Slider from "@react-native-community/slider";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Entypo, Foundation } from "@expo/vector-icons";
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
  isMuted: boolean;
  toggleMuted: () => void;
  playFormPos: (x: number) => void;
};

const FullscreenPlayer = ({
  name,
  speaker,
  toggle,
  currentPos,
  totalDur,
  togglePlayPause,
  toggleMuted,
  playFormPos,
  isPlaying,
  isMuted,
}: FullscreenPlayerProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.rowFlex}>
        <Pressable onPress={toggle}>
          <Entypo name="chevron-down" size={25} color={PRIMARY_COLOR} />
        </Pressable>
        <Text
          style={styles.title}
          numberOfLines={1}
          textBreakStrategy="simple"
          lineBreakMode="tail"
        >
          {name}
        </Text>
        <Entypo name="heart-outlined" size={25} color={PRIMARY_COLOR} />
      </View>
      <View style={styles.player}>
        <View style={styles.infoContainer}>
          <View style={styles.img} />
          <View style={styles.speakerContainer}>
            <Text style={styles.title}>{name}</Text>
            <Text>{speaker}</Text>
          </View>
        </View>
        <View>
          <View style={styles.rowFlex}>
            <View style={styles.rowFlex}>
              <Text>{formatTime(currentPos)} / </Text>
              <Text>{formatTime(totalDur)}</Text>
            </View>
            <Pressable onPress={toggleMuted}>
              <Foundation name={isMuted ? "volume-strike" : "volume"} size={24} color={PRIMARY_COLOR} />
            </Pressable>
          </View>
          <Slider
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
              <Entypo
                name="controller-jump-to-start"
                size={30}
                color={PRIMARY_COLOR}
              />
            </Pressable>
            <Pressable
              style={[styles.btn, styles.playPause]}
              onPress={togglePlayPause}
            >
              <Entypo
                name={isPlaying ? "controller-paus" : "controller-play"}
                size={30}
                color={BG_COLOR}
              />
            </Pressable>
            <Pressable style={styles.btn}>
              <Entypo name="controller-next" size={30} color={PRIMARY_COLOR} />
            </Pressable>
          </View>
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
    gap: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  player: {
    flex: 1,
    justifyContent: "space-around",
  },
  btnContainer: {
    marginTop: 35,
    justifyContent: "space-around",
  },
  btn: {
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    padding: 8,
    borderRadius: 50,
  },
  playPause: {
    borderColor: "transparent",
    backgroundColor: PRIMARY_COLOR,
    padding: 15,
  },
});
