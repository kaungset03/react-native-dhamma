import { Link } from "expo-router";
import { Entypo } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useEffect, useRef, useState } from "react";
import {
  Audio,
  AVPlaybackStatus,
  InterruptionModeAndroid,
  InterruptionModeIOS,
} from "expo-av";
import {
  BG_COLOR,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from "../../constants/constants";
import PlayerControls from "../../components/PlayerControls";

const PlayerScreen = () => {
  const soundRef = useRef<Audio.Sound>();
  const [playbackStatus, setPlaybackStatus] = useState<AVPlaybackStatus>();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  useEffect(() => {
    //* create a sound object with mp3 url
    const createSoundObj = async () => {
      await Audio.setAudioModeAsync({
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
        interruptionModeIOS: InterruptionModeIOS.DuckOthers,
        interruptionModeAndroid: InterruptionModeAndroid.DuckOthers,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: true,
      });
      const { sound } = await Audio.Sound.createAsync(
        require("../../assets/good-night.mp3"),
        { shouldPlay: true, volume: 1, isMuted: false },
        (e) => {
          if (e.isLoaded && e.didJustFinish) {
            soundRef.current?.replayAsync();
          }
          setPlaybackStatus(e);
        },
        false
      );
      soundRef.current = sound;
      await soundRef.current.playAsync();
    };
    createSoundObj();
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);

  const togglePlayPauseSound = async () => {
    if (soundRef.current) {
      isPlaying
        ? await soundRef.current.pauseAsync()
        : await soundRef.current.playAsync();
      setIsPlaying((prev) => !prev);
    }
  };

  const toggleMute = async () => {
    if (soundRef.current) {
      const updated = !isMuted;
      setIsMuted(updated);
      await soundRef.current.setIsMutedAsync(updated);
    }
  };

  const playFromCertainPos = async (x: number) => {
    if (soundRef.current) {
      await soundRef.current.setPositionAsync(x);
    }
  };

  if (playbackStatus && playbackStatus.isLoaded) {
    return (
      <SafeAreaView style={styles.container}>
        <Link href={".."} asChild>
          <Pressable style={styles.btn}>
            <Entypo name="chevron-left" size={25} color={PRIMARY_COLOR} />
          </Pressable>
        </Link>
        <View style={styles.player}>
          <View style={styles.infoContainer}>
            <View style={styles.img} />
            <View style={styles.speakerContainer}>
              <Text style={styles.title}>How to do this in react - 0</Text>
              <Text>John Doe</Text>
            </View>
          </View>
          <PlayerControls
            currentPos={playbackStatus.positionMillis}
            totalDur={playbackStatus.durationMillis}
            togglePlayPause={togglePlayPauseSound}
            isPlaying={isPlaying}
            isMuted={isMuted}
            toggleMute={toggleMute}
            playFormPos={playFromCertainPos}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={[styles.container, styles.loader]}>
      <ActivityIndicator size={35} color={PRIMARY_COLOR} />
    </View>
  );
};
export default PlayerScreen;
const styles = StyleSheet.create({
  rowFlex: {
    flexDirection: "row",
    alignItems: "center",
  },
  loader: {
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
    padding: 12,
  },
  player: {
    flex: 1,
    justifyContent: "space-around",
  },
  btn: {
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    alignSelf: "flex-start",
    padding: 8,
    borderRadius: 25,
  },
  img: {
    width: "75%",
    maxWidth: 300,
    aspectRatio: 1 / 1,
    backgroundColor: SECONDARY_COLOR,
    borderRadius: 10,
  },
  infoContainer: {
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
  },
  speakerContainer: {
    alignItems: "center",
    gap: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
